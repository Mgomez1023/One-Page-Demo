// Artwork behind each demo business. All drawn in code, no image files.

// Spa: still water and stacked stones.
function Water() {
  return (
    <g className="water">
      <g className="ripples" fill="none">
        {Array.from({ length: 7 }, (_, i) => (
          <ellipse key={i} cx="640" cy="545" rx={130 + i * 78} ry={26 + i * 21} style={{ '--i': i }} strokeOpacity={1 - i * 0.12} />
        ))}
      </g>
      <g className="stones">
        <path d="M508 540C502 498 560 482 640 482C724 482 778 500 772 540C766 572 706 580 640 580C572 580 514 572 508 540Z" fill="#24443A" />
        <path d="M546 458C544 426 590 410 648 412C708 414 742 432 736 460C730 484 690 490 640 490C590 490 548 482 546 458Z" fill="#4F7263" />
        <path d="M584 396C584 370 616 358 648 360C682 362 704 376 700 396C696 414 670 420 642 420C612 420 584 414 584 396Z" fill="#E7B08E" />
        <path d="M642 360C640 318 652 286 682 258" fill="none" stroke="#24443A" strokeWidth="4" strokeLinecap="round" />
        <path d="M660 300C622 296 604 272 604 240C638 242 660 264 660 300Z" fill="#24443A" />
        <path d="M680 260C676 222 698 196 732 188C740 224 720 252 680 260Z" fill="#4F7263" />
      </g>
    </g>
  );
}

// Flooring: a herringbone floor, half laid.
const W = 56;
const L = W * 4;
const WOOD = ['#B9793B', '#C88B4B', '#A9682F', '#D29A5B', '#9A5C29', '#BF8243'];
const PLANKS = [];
for (let row = -14; row < 26; row++) {
  for (let col = -4; col < 5; col++) {
    const x = row * W + col * 2 * L;
    const y = row * W;
    for (const [px, py, w, h] of [[x, y, L, W], [x, y + W, W, L]]) {
      // Where this plank's middle lands once the floor is turned 45 degrees
      const a = px + w / 2;
      const b = py + h / 2;
      const cx = 760 + (a - b) * Math.SQRT1_2;
      const cy = -320 + (a + b) * Math.SQRT1_2;
      if (cx < 520 || cx > 1420 || cy < -140 || cy > 860) continue; // bare subfloor on the left
      const n = Math.abs(row * 7 + col * 13 + (w > h ? 3 : 0));
      PLANKS.push({ px, py, w, h, fill: WOOD[n % WOOD.length], wait: (cx - 520) / 900 });
    }
  }
}

function Herringbone() {
  return (
    <g transform="translate(760 -320) rotate(45)">
      {PLANKS.map((p) => (
        <g key={`${p.px},${p.py}`} className="plank" style={{ '--wait': p.wait.toFixed(2) }}>
          <rect x={p.px + 1.5} y={p.py + 1.5} width={p.w - 3} height={p.h - 3} fill={p.fill} />
          <path
            d={p.w > p.h
              ? `M${p.px + 14} ${p.py + 18}h${p.w - 60}M${p.px + 50} ${p.py + 36}h${p.w - 72}`
              : `M${p.px + 18} ${p.py + 14}v${p.h - 60}M${p.px + 36} ${p.py + 50}v${p.h - 72}`}
            stroke="#2A1A10" strokeOpacity="0.2" strokeWidth="2"
          />
        </g>
      ))}
    </g>
  );
}

// Salon: one long sweep of hair.
const HAIR = ['#E4502A', '#17101F', '#F2784B', '#C23A1C', '#17101F', '#FF9A6B'];

function Hair() {
  return (
    <g fill="none" strokeLinecap="round" strokeWidth="15">
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          className="strand"
          pathLength="1"
          style={{ '--i': i }}
          stroke={HAIR[i % HAIR.length]}
          d={`M${640 + i * 17} -30C${430 + i * 22} ${190 + i * 5} ${930 + i * 9} ${330 + i * 8} ${560 + i * 27} 760`}
        />
      ))}
    </g>
  );
}

const SCENES = { spa: Water, floors: Herringbone, salon: Hair };

export default function Scene({ name }) {
  const Art = SCENES[name];
  return (
    <svg className="scene" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Art />
    </svg>
  );
}
