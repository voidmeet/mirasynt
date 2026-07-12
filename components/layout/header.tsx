"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Header({ showLogo }: { showLogo: boolean }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="section-shell flex items-center justify-between py-5">
        <div className="flex h-9 items-baseline">
          {showLogo && (
            <motion.div layoutId="mirasynt-logo" className="flex select-none items-baseline">
              <span className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                MIRASYNT
              </span>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: showLogo ? 1 : 0, y: showLogo ? 0 : -10 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <MagneticButton
            href="#hiring"
            variant="ghost"
            className="!px-5 !py-2.5 text-xs"
          >
            We're hiring
          </MagneticButton>
        </motion.div>
      </div>
    </header>
  );
}
