import { useMemo } from 'react';

const COUNT = 24;
const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (t) => { const c = clamp(t); return c * c * (3 - 2 * c); };
const mix = (a, b, t) => a + (b - a) * t;
const f = (n) => n.toFixed(1);

// Petals sit at the golden angle and unfurl from the centre outwards.
function petals(open) {
  return Array.from({ length: COUNT }, (_, n) => {
    const i = COUNT - 1 - n;            // draw outer petals first
    const k = i / (COUNT - 1);          // 0 = centre, 1 = outside
    const g = ease(open * 1.5 - k * 0.5);
    const r = mix(6 + k * 24, 9 + k ** 0.85 * 92, g);
    const s = mix(16 + k * 22, 20 + k * 52, g);
    const h = s * 0.92;
    const y = -r * 0.62;
    const shade = [[74, 156], [12, 42], [30, 66]].map(([a, b]) => Math.round(mix(a, b, k ** 0.8)));
    return {
      id: i,
      fill: `rgb(${shade})`,
      transform: `translate(200 190) scale(${mix(0.8, 1, g).toFixed(3)} 1) rotate(${f(i * 137.5 + (1 - g) * 70)})`,
      d: `M${f(-s)} ${f(y + h * 0.35)}`
        + `C${f(-s * 1.08)} ${f(y - h * 0.55)} ${f(-s * 0.5)} ${f(y - h * 0.95)} ${f(-s * 0.08)} ${f(y - h * 0.86)}`
        + `C${f(s * 0.12)} ${f(y - h * 1.02)} ${f(s * 1.1)} ${f(y - h * 0.7)} ${f(s)} ${f(y + h * 0.35)}`
        + `C${f(s * 0.7)} ${f(y + h * 1.05)} ${f(-s * 0.7)} ${f(y + h * 1.05)} ${f(-s)} ${f(y + h * 0.35)}Z`,
    };
  });
}

/**
 * open: 0 = closed bud, 1 = full bloom.
 * tone: 'full' = colored in, 'red' = line drawing for the deep rose background.
 */
export default function Rose({ open = 1, stem = true, tone = 'full', viewBox = '0 0 400 560', className }) {
  const shapes = useMemo(() => petals(clamp(open)), [open]);
  const drawn = tone === 'red';
  const line = 'var(--cream)';
  const green = drawn ? { fill: 'var(--rose)', stroke: line } : { fill: 'var(--ink)', stroke: 'var(--ink)' };
  const bud = drawn ? ['var(--rose)', 'var(--rose)', 'var(--rose)'] : ['#4A0C1E', '#7A1730', '#9C2A42'];

  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true">
      {stem && (
        <g {...green} strokeWidth={drawn ? 1.4 : 2}>
          <path d="M200 230C204 330 190 420 204 556" fill="none" strokeWidth={drawn ? 3 : 6} strokeLinecap="round" />
          <path d="M198 430C160 420 120 380 104 330C160 336 194 372 198 430Z" />
          <path d="M197 480C230 474 276 440 296 392C240 394 204 426 197 480Z" />
        </g>
      )}
      <g stroke={line} strokeWidth={drawn ? 1.4 : 1.7} strokeLinejoin="round">
        <g opacity={clamp((open - 0.06) * 8)}>
          {shapes.map((p) => (
            <path key={p.id} d={p.d} transform={p.transform} fill={drawn ? 'var(--rose)' : p.fill} />
          ))}
        </g>
        <g opacity={clamp(1 - (open - 0.1) * 7)}>
          <path d="M204 112C160 140 146 214 200 242C254 214 246 146 204 112Z" fill={bud[0]} />
          <path d="M200 242C262 220 254 158 226 134C222 172 190 190 200 242Z" fill={bud[1]} />
          <path d="M200 242C140 222 144 160 172 138C176 170 226 184 200 242Z" fill={bud[2]} />
          <path {...green} d="M200 246C176 238 158 214 156 186C178 198 194 216 200 246Z" />
          <path {...green} d="M200 246C224 238 242 214 244 186C222 198 206 216 200 246Z" />
        </g>
      </g>
    </svg>
  );
}
