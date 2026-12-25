import { COLORS, PATHS, PICTURES, PIECE_IDS, PIECES, STAGE_BOX, transformOf, type PictureId, type PieceId } from "@/lib/blocks/pieces";

export type Tone = "dark" | "light" | "mono";

/** Fill for a piece. On light backgrounds the white ball turns plum so it can be seen. */
export function fillOf(id: PieceId, tone: Tone) {
  if (tone === "mono") return "currentColor";
  if (tone === "light" && id === "ball") return COLORS.plum;
  return PIECES[id].color;
}

/** A flat picture made of the eight pieces. */
export function Picture({
  name,
  tone = "dark",
  fit = "tight",
  missing,
  only,
  className,
  title,
}: {
  name: PictureId;
  tone?: Tone;
  /** "tight" crops to the picture; "stage" keeps one box for all pictures, so they can turn into each other. */
  fit?: "tight" | "stage";
  /** Draw this piece as a dashed gap. */
  missing?: PieceId;
  /** Draw only these pieces, and the rest as gaps. */
  only?: readonly PieceId[];
  className?: string;
  title?: string;
}) {
  const { pieces, width, height } = PICTURES[name];
  const pad = 4;
  const box = fit === "stage" ? `${-STAGE_BOX / 2} ${-STAGE_BOX / 2} ${STAGE_BOX} ${STAGE_BOX}` : `${-width / 2 - pad} ${-height / 2 - pad} ${width + pad * 2} ${height + pad * 2}`;
  return (
    <svg viewBox={box} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} data-picture="">
      {PIECE_IDS.map((id) => {
        const gap = id === missing || (only && !only.includes(id));
        return (
          <path
            key={id}
            data-piece={id}
            d={PATHS[PIECES[id].shape]}
            style={{ transform: transformOf(pieces[id]) }}
            {...(gap ? { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeDasharray: "7 6" } : { fill: fillOf(id, tone) })}
          />
        );
      })}
    </svg>
  );
}

/** One piece on its own, used as a marker. */
export function Piece({ id, tone = "dark", className }: { id: PieceId; tone?: Tone; className?: string }) {
  return (
    <svg viewBox="-58 -58 116 116" className={className} aria-hidden="true">
      <path d={PATHS[PIECES[id].shape]} fill={fillOf(id, tone)} transform={PIECES[id].shape === "dome" ? undefined : "scale(1.7)"} />
    </svg>
  );
}

/** Dashed m on the table top, or just one gap in it. lib/client sizes it to match the 3D blocks. */
export function Outline({ only }: { only?: PieceId }) {
  const { width, height, pieces } = PICTURES.m;
  return (
    <div data-outline aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-white/50 [.has-table_&]:block">
      <svg viewBox={`${-width / 2} ${-height / 2} ${width} ${height}`} className="block w-full overflow-visible">
        {PIECE_IDS.filter((id) => !only || id === only).map((id) => (
          <path key={id} d={PATHS[PIECES[id].shape]} transform={`translate(${pieces[id][0]} ${pieces[id][1]}) rotate(${pieces[id][2]})`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="6 5" />
        ))}
      </svg>
    </div>
  );
}
