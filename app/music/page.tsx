"use client";

import { motion } from "framer-motion";
import { Footer } from "@/components/layout/Footer";
import { BigCta, SectionLabel } from "@/components/sections/BigCta";
import { DrumSequencer } from "@/components/drum-sequencer";
import { useLang } from "@/lib/i18n";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export default function Drums() {
  const { t, lang } = useLang();
  return (
    <div className="min-h-screen bg-black text-white">
      <main className="px-6 md:px-10 pt-36 md:pt-44">
        <section className="pb-16 md:pb-20">
          <SectionLabel>Drums</SectionLabel>
          <h1
            className={`${lang === "ru" ? "text-[11vw] md:text-[8vw]" : "text-[13vw] md:text-[9.5vw]"} font-black leading-[0.9] tracking-[-0.045em]`}
          >
            {["Before code,", "there was rhythm."].map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 + i * 0.12 }}
              >
                {t(line)}
              </motion.span>
            ))}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            {t("I'm a drummer. Keeping time is the oldest skill I have, and it shows up everywhere else, from how I pace a game to when an animation should land.")}
          </p>
        </section>

        <section className="pb-20 md:pb-28">
          <SectionLabel>Make a beat</SectionLabel>
          <DrumSequencer />
        </section>

        <BigCta eyebrow="Need a drummer?" title="Let's play" />
      </main>
      <Footer />
    </div>
  );
}
