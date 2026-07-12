"use client";

import { motion } from "framer-motion";
import { GlowCard } from "@/components/ui/glow-card";
import { perks } from "@/data/perks";
import { cn } from "@/lib/utils";

// Bento spans — a couple of perks get more room to feel like the "headline"
// benefits (ownership + global reach) without turning this into a ranked list.
const spanMap: Record<number, string> = {
  4: "sm:col-span-2",
  6: "sm:col-span-2",
};

export function WhyJoin() {
  return (
    <section className="relative py-32">
      <div className="section-shell">
        <div className="mb-16 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-4"
          >
            Why Join Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl"
          >
            A team built around ownership, not headcount.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          {perks.map((perk, i) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 4) * 0.06, duration: 0.5 }}
              className={cn("sm:col-span-2 lg:col-span-1", spanMap[i])}
            >
              <GlowCard className="h-full">
                <perk.icon
                  className="h-6 w-6 text-accent-cyan"
                  strokeWidth={1.5}
                />
                <h3 className="mt-5 text-lg font-medium text-ink">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {perk.description}
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
