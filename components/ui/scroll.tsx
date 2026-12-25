import { PATHS, PICTURES, PIECE_IDS, PIECES } from "@/lib/blocks/pieces";
import { cn } from "@/lib/utils";

/** Says that there is more below, and what it is. A block drops into its place; a click goes there. */
export function Cue({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={to} data-cue className={cn("cue", className)}>
      <svg viewBox="0 0 26 38" aria-hidden="true">
        <path d="M2.5 21.5V35.5H23.5V21.5" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 3" />
        <rect className="cue-block" x="5" y="17" width="16" height="16" fill="#C9E265" />
      </svg>
      <span data-cue-text>{children}</span>
    </a>
  );
}

/** The top edge of a section: a dome, like the two in the m, that flattens as the section arrives. */
export function Rise({ color }: { color: string }) {
  return <span data-rise aria-hidden="true" className="rise" style={{ backgroundColor: color }} />;
}

/** How far down the page you are: the m, put together piece by piece. Goes back to the top. */
export function Progress() {
  const { width, height, pieces } = PICTURES.m;
  const order = [...PIECE_IDS].sort((a, b) => pieces[b][1] - pieces[a][1] || pieces[a][0] - pieces[b][0]);
  return (
    <button type="button" data-progress aria-label="Back to top" className="progress" tabIndex={-1}>
      <svg viewBox={`${-width / 2 - 3} ${-height / 2 - 3} ${width + 6} ${height + 6}`} aria-hidden="true">
        {order.map((id) => {
          const [x, y, r] = pieces[id];
          const shape = { d: PATHS[PIECES[id].shape], transform: `translate(${x} ${y}) rotate(${r})` };
          return (
            <g key={id}>
              <path {...shape} fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" />
              <g data-part><path {...shape} fill={PIECES[id].color} /></g>
            </g>
          );
        })}
      </svg>
    </button>
  );
}
