import { useEffect, useState } from 'react';

// Turns true the first time the element scrolls into view, then stays true.
export function useInView(ref, threshold = 0.3) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      watcher.disconnect();
    }, { threshold });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [ref, threshold]);

  return seen;
}
