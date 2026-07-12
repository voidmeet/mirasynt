"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAME = "MIRASYNT";

/**
 * Signature moment: two light lines — blue and violet, standing in for
 * every separate discipline the company brings together — travel from
 * opposite edges of the screen and meet at the center. Where they meet,
 * the wordmark assembles letter by letter. The whole mark then morphs
 * (via a shared layoutId with the header logo) up into the nav bar,
 * literally becoming the thing the tagline describes: built to work as one.
 */
export function Reveal({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"lines" | "letters" | "hold" | "exit">(
    "lines"
  );

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("letters"), 900);
    const t2 = setTimeout(() => setPhase("hold"), 900 + 900);
    const t3 = setTimeout(() => setPhase("exit"), 900 + 900 + 500);
    const t4 = setTimeout(() => onComplete(), 900 + 900 + 500 + 550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {phase !== "exit" && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-base"
        >
          {/* converging lines */}
          {phase === "lines" && (
            <div className="relative flex h-px w-full max-w-md items-center justify-center">
              <motion.span
                initial={{ x: "-140%", opacity: 0 }}
                animate={{ x: "0%", opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-1/2 h-px w-1/2 -translate-x-full bg-gradient-to-r from-transparent to-accent-blue"
              />
              <motion.span
                initial={{ x: "140%", opacity: 0 }}
                animate={{ x: "0%", opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-1/2 h-px w-1/2 bg-gradient-to-l from-transparent to-accent-violet"
              />
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.4 }}
                className="absolute h-2 w-2 rounded-full bg-white shadow-[0_0_30px_10px_rgba(255,255,255,0.5)]"
              />
            </div>
          )}

          {/* wordmark assembly + shared-layout handoff to header */}
          {(phase === "letters" || phase === "hold") && (
            <motion.div
              layoutId="mirasynt-logo"
              className="flex select-none items-baseline"
            >
              {NAME.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 24, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: i * 0.045,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-7xl"
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
