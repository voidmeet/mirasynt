import { Button } from "@/components/ui/button";
import { skills } from "@/data/content";

const FRAMES = 32;
/** Where each piece sits in the last frame (fractions of the image), from the 3D scene, and how far below it the caption hangs. */
const spots: Record<string, [x: number, y: number, below: number]> = {
  dome1: [0.5865, 0.2743, 0.125], dome2: [0.8325, 0.26, 0.125],
  tall: [0.5051, 0.5479, 0.11], ball: [0.7111, 0.5181, 0.11], wedge: [0.8917, 0.492, 0.09],
  corner: [0.505, 0.7741, 0.1], sq1: [0.7082, 0.7301, 0.1], sq2: [0.8865, 0.6914, 0.095],
};

function Still({ frame, eager }: { frame: string; eager?: boolean }) {
  return (
    <picture>
      <source media="(max-width: 1023px)" srcSet={`/hero/s${frame}.webp`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/hero/l${frame}.webp`} width={1600} height={900} alt="" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className="hero-still" />
    </picture>
  );
}

/**
 * The opening: the company in one sentence, over the m as eight solid pieces of glass.
 * Scrolling walks around it while it comes apart, like an exploded engineering drawing, and names the disciplines.
 * Without motion or JavaScript these are two still scenes, one after the other.
 */
export function Hero() {
  return (
    <section data-hero data-seq={FRAMES} className="hero" aria-label="Introduction">
      <div className="hero-pin">
        <div data-scene="a" className="hero-scene">
          <Still frame="00" eager />
          <div className="hero-words shell">
            <div className="lg:w-[47%]">
              <h1 className="text-d-1">Software your business can depend on</h1>
              <p className="mt-5 max-w-[31rem] text-lead text-lilac lg:mt-7">
                Mirasynt designs, builds and runs web, mobile, cloud and AI systems. One senior team is accountable from the first plan to daily operation.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 lg:mt-9">
                <Button href="/contact">Discuss your project</Button>
                <a href="#services" className="text-link inline-block py-2.5">See our services</a>
              </div>
            </div>
          </div>
        </div>
        <div data-scene="b" className="hero-scene">
          <Still frame="31" />
          <div className="hero-words shell">
            <div className="lg:w-[37%]">
              <h2 className="text-d-2">Eight disciplines, one team</h2>
              <p className="mt-5 max-w-[28rem] text-lead text-lilac lg:mt-6">
                Projects fail in the gaps between vendors. We keep every discipline a product needs in one team, under one plan and one contract.
              </p>
              <ul className="hero-list mt-5 grid grid-cols-2 gap-x-6 text-lg font-bold">
                {skills.map((s) => <li key={s.piece} className="py-0.5">{s.title}</li>)}
              </ul>
            </div>
          </div>
          <ul className="hero-tags" aria-hidden="true">
            {skills.map((s) => {
              const [x, y, below] = spots[s.piece];
              return <li key={s.piece} data-x={x} data-y={y + below}>{s.title}</li>;
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
