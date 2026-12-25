import Link from "next/link";
import { Render } from "@/components/blocks/render";
import { Button } from "@/components/ui/button";
import { Rise } from "@/components/ui/scroll";
import { problems } from "@/data/content";
import { getService } from "@/data/services";

/** From a problem to the services it takes, to what is true once it is solved. Native details: one open at a time. */
export function Solutions() {
  return (
    <section id="solutions" className="risen on-light bg-white pb-28 pt-20 lg:pb-52 lg:pt-32" aria-labelledby="solutions-title">
      <Rise color="#fff" />
      <div className="shell">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <h2 id="solutions-title" className="text-d-1 lg:col-span-7">What is the problem?</h2>
          <p className="max-w-[34rem] self-end text-lead text-ink-soft lg:col-span-5">
            A service can be delivered and still leave you with the problem. So we start from the problem, put together what it needs, and finish when it is solved.
          </p>
        </div>
        <div data-problems className="problems mt-10 lg:mt-16">
          {problems.map((p, i) => (
            <details key={p.q} name="problem" open={i === 0} className="problem">
              <summary>{p.q}</summary>
              <div className="problem-answer">
                <ul className={p.services.length > 2 ? "parts grid-cols-3" : "parts grid-cols-2"}>
                  {p.services.map((slug) => {
                    const s = getService(slug)!;
                    return (
                      <li key={slug}>
                        <Link href={`/services/${slug}`} className="group block">
                          <Render name={s.picture} className="aspect-[6/5]" sizes="(min-width: 1024px) 20vw, 32vw" />
                          <span className="mt-2.5 block pr-2 text-[0.95rem] font-bold leading-tight group-hover:underline sm:text-lg">{s.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-6 max-w-xl text-lg text-ink-soft lg:mt-8">{p.how}</p>
                <p className="mt-5 max-w-[26ch] text-d-3 font-bold sm:max-w-[30ch]">Solved when {p.solved}</p>
                <Button href="/contact" look="plum" className="mt-7">Tell us about yours</Button>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
