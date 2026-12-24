/**
 * Signature visual: eight discipline strands converge into one product line.
 * Pure SVG + CSS (stroke draw-in) + SMIL pulses — no JS, no canvas.
 */
const strands = ["Strategy", "Design", "Web", "Mobile", "Cloud", "DevOps", "AI", "QA"];

const W = 1200;
const H = 520;
const JOIN_X = 760;
const JOIN_Y = H / 2;

function strandPath(i: number) {
  const y = 40 + (i * (H - 80)) / (strands.length - 1);
  return `M 120 ${y} C 420 ${y}, 520 ${JOIN_Y}, ${JOIN_X} ${JOIN_Y}`;
}

export function Convergence() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label="Eight disciplines — strategy, design, web, mobile, cloud, DevOps, AI and QA — converging into one product."
    >
      <defs>
        <linearGradient id="strand-fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0C0C0E" stopOpacity="0.15" />
          <stop offset="1" stopColor="#0C0C0E" stopOpacity="0.9" />
        </linearGradient>
        {strands.map((_, i) => (
          <path key={i} id={`strand-${i}`} d={strandPath(i)} />
        ))}
        <path id="trunk" d={`M ${JOIN_X} ${JOIN_Y} L ${W - 40} ${JOIN_Y}`} />
      </defs>

      {strands.map((label, i) => {
        const y = 40 + (i * (H - 80)) / (strands.length - 1);
        return (
          <g key={label}>
            <text
              x={104}
              y={y + 5}
              textAnchor="end"
              className="hidden fill-ink-muted font-mono text-[15px] uppercase tracking-[0.12em] sm:block"
            >
              {label}
            </text>
            <circle cx={120} cy={y} r={4} className="fill-ink" />
            <path
              d={strandPath(i)}
              pathLength={1}
              fill="none"
              stroke="url(#strand-fade)"
              strokeWidth={1.6}
              className="strand"
              style={{ "--i": i } as React.CSSProperties}
            />
          </g>
        );
      })}

      {/* Trunk: the single product line */}
      <path
        d={`M ${JOIN_X} ${JOIN_Y} L ${W - 40} ${JOIN_Y}`}
        pathLength={1}
        fill="none"
        stroke="#2E3BFF"
        strokeWidth={3}
        className="strand"
        style={{ "--i": strands.length + 2 } as React.CSSProperties}
      />
      <circle cx={JOIN_X} cy={JOIN_Y} r={9} fill="#F4F2ED" stroke="#0C0C0E" strokeWidth={2} />
      <circle cx={W - 40} cy={JOIN_Y} r={7} fill="#FF5A1F" />
      <text
        x={W - 40}
        y={JOIN_Y - 22}
        textAnchor="end"
        className="hidden fill-ink font-mono text-[15px] uppercase tracking-[0.12em] sm:block"
      >
        Your product
      </text>

      {/* Travelling pulses (hidden under reduced motion via CSS) */}
      {strands.map((_, i) => (
        <circle key={`p-${i}`} r={3.5} opacity={0} className="pulse fill-accent">
          <set attributeName="opacity" to="1" begin={`${2 + i * 0.45}s`} />
          <animateMotion dur="3.2s" begin={`${2 + i * 0.45}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1">
            <mpath href={`#strand-${i}`} />
          </animateMotion>
        </circle>
      ))}
      <circle r={5} opacity={0} className="pulse fill-signal">
        <set attributeName="opacity" to="1" begin="3.2s" />
        <animateMotion dur="2.4s" begin="3.2s" repeatCount="indefinite">
          <mpath href="#trunk" />
        </animateMotion>
      </circle>
    </svg>
  );
}
