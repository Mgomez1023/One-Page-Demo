import { useEffect, useState } from 'react';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Goes 0 -> 1 once, as soon as `play` is true. Skips straight to 1 for people who turn motion off.
export function useBloom(ms = 3200, play = true) {
  const [open, setOpen] = useState(() => (still() ? 1 : 0));

  useEffect(() => {
    if (!play || still()) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.max(0, Math.min(1, (now - start) / ms));
      setOpen(1 - (1 - t) ** 3);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [ms, play]);

  return open;
}
