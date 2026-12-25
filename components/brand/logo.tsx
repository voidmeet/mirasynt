import { PATHS, PICTURES, PIECE_IDS, PIECES } from "@/lib/blocks/pieces";
import { fillOf, type Tone } from "@/components/blocks/picture";
import { WORDMARK_LETTERS, WORDMARK_M, WORDMARK_VIEWBOX } from "./logo-data";

/** The Mirasynt wordmark. Letters take the text colour; the m keeps its eight colours unless mono. */
export function Wordmark({ tone = "dark", className, title = "Mirasynt" }: { tone?: Tone; className?: string; title?: string }) {
  const { x, y, scale } = WORDMARK_M;
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        {PIECE_IDS.map((id) => {
          const [px, py, r] = PICTURES.m.pieces[id];
          return <path key={id} d={PATHS[PIECES[id].shape]} fill={fillOf(id, tone)} transform={`translate(${px} ${py}) rotate(${r})`} />;
        })}
      </g>
      <path d={WORDMARK_LETTERS} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
