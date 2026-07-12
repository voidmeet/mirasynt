"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/sections/reveal";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Hiring } from "@/components/sections/hiring";
import { WhyJoin } from "@/components/sections/why-join";
import { Contact } from "@/components/sections/contact";
import { AmbientBackground } from "@/components/background/ambient-background";

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);

  // Lock scroll while the reveal sequence plays.
  useEffect(() => {
    document.body.style.overflow = introDone ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introDone]);

  return (
    <>
      <AmbientBackground />

      {!introDone && <Reveal onComplete={() => setIntroDone(true)} />}

      <Header showLogo={introDone} />

      <main>
        <Hero />
        <Services />
        <Hiring />
        <WhyJoin />
        <Contact />
      </main>
    </>
  );
}
