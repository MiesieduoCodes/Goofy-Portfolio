"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Camera, Code, Gamepad2, Music } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import PhotoCarousel from "@/components/photo-carousel";
import { BigCta, SectionLabel } from "@/components/sections/BigCta";
import { LOCATIONS, PlaceTime } from "@/components/world-clock";
import { TIMELINE, TOOLS } from "@/lib/story";
import { useLang } from "@/lib/i18n";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const STATEMENT =
  "I'm Goofy, a developer from the build-it-yourself school. I make apps, games and websites, mostly the ones I wish existed.";

const disciplines = [
  { title: "Code", icon: Code, text: "Websites and mobile apps with Next.js, React Native and TypeScript." },
  { title: "Games", icon: Gamepad2, text: "Gameplay systems and interactive worlds in Unity & C#." },
  { title: "Photography", icon: Camera, text: "Nature, skies and streets." },
  { title: "Drums", icon: Music, text: "Drumming and rhythm." },
];

const skills = {
  apps: TOOLS.mobile,
  web: TOOLS.web,
  games: TOOLS.games,
};

function RevealWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block font-semibold">
      {word}
    </motion.span>
  );
}

// Big statement that lights up word by word as it scrolls through the viewport
function ScrollRevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="flex flex-wrap text-3xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
      {words.map((word, i) => (
        <RevealWord key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

export default function About() {
  const { t, lang } = useLang();
  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: portraitProgress } = useScroll({ target: portraitRef, offset: ["start end", "end start"] });
  const portraitY = useTransform(portraitProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="px-6 md:px-10 pt-36 md:pt-44">
        {/* ── Statement ── */}
        <section className="pb-20 md:pb-28">
          <SectionLabel>About</SectionLabel>
          <h1 className="sr-only">{t("About")} — Miesieduo Veria</h1>
          <ScrollRevealText text={t(STATEMENT)} />
        </section>

        {/* ── Portrait + bio ── */}
        <section className="grid gap-12 pb-28 md:grid-cols-12 md:gap-16 md:pb-28">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <motion.div
                ref={portraitRef}
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                whileInView={{ clipPath: "inset(0% 0 0 0)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-white/5"
              >
                <motion.div style={{ y: portraitY }} className="absolute -inset-[8%]">
                  <Image
                    src="/Miesieduoveria.png"
                    alt="Portrait of Miesieduo Veria"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-[50%_25%] grayscale contrast-110 transition-all duration-700 group-hover:grayscale-0"
                  />
                </motion.div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-5 text-sm text-white/70">
                  <span>Miesieduo Veria</span>
                  <span>{t("Portrait")} — {new Date().getFullYear()}</span>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
              className="space-y-6 text-lg md:text-2xl leading-relaxed text-white/70"
            >
              <p>
                {t("I've made websites for clients since 2022, games with Kanqi Studios, and a whole suite of Android apps that now runs my own phone. In 2026 I started studying aviation, so code happens in the evenings and at weekends.")}
              </p>
              <p>
                {t("Off the screen I teach English to children, play the drums and walk around with a camera.")}
              </p>
            </motion.div>

            {/* Quick facts */}
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10">
              {[
                { term: "From", value: t(LOCATIONS.home.label) },
                {
                  term: "Currently",
                  value: (
                    <>
                      {t(LOCATIONS.current.label)} · <PlaceTime timeZone={LOCATIONS.current.timeZone} />
                    </>
                  ),
                },
                { term: "Focus", value: t("Web · Mobile · Games") },
                { term: "Status", value: `${t("Available")} — ${new Date().getFullYear()}` },
              ].map((fact) => (
                <div key={fact.term} className="bg-black p-5 md:p-6">
                  <dt className="mb-2 text-sm text-white/60">{t(fact.term)}</dt>
                  <dd className="text-sm md:text-base font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Disciplines ── */}
        <section className="pb-20 md:pb-28">
          <SectionLabel>Disciplines</SectionLabel>
          <ul>
            {disciplines.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.08 }}
                className="group relative border-t border-white/10 last:border-b overflow-hidden"
              >
                {/* White fill that wipes up on hover */}
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" />
                <div className="relative grid grid-cols-12 items-center gap-4 py-6 md:py-10 transition-colors duration-500 group-hover:text-black">
                  <span className="col-span-2 md:col-span-1 font-mono text-xs text-white/60 group-hover:text-black/50">0{i + 1}</span>
                  <span className="col-span-10 md:col-span-6 text-4xl md:text-7xl font-black uppercase tracking-tighter">{t(item.title)}</span>
                  <span className="col-span-10 col-start-3 md:col-start-auto md:col-span-4 text-sm text-white/70 group-hover:text-black/70">{t(item.text)}</span>
                  <item.icon className="hidden md:block col-span-1 h-7 w-7 justify-self-end transition-transform duration-500 group-hover:rotate-12" />
                </div>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* ── Skills ── */}
        <section className="pb-20 md:pb-28">
          <SectionLabel>Toolkit</SectionLabel>
          <div className="grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:grid-cols-3">
            {Object.entries(skills).map(([category, items], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="bg-black p-6 md:p-8"
              >
                <p className="mb-6 text-sm capitalize text-white/60">{t(category)}</p>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item} className="text-sm md:text-base font-semibold">
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Experience ── */}
        <section className="pb-20 md:pb-28">
          <SectionLabel>So far</SectionLabel>
          <ol>
            {TIMELINE.map((item) => (
              <li key={item.title} className="grid grid-cols-12 items-baseline gap-x-4 gap-y-1 border-t border-white/10 py-6 last:border-b md:py-8">
                <span className="col-span-12 text-base tabular-nums text-umber-300 md:col-span-3">{(lang === "ru" && item.whenRu) || item.when}</span>
                <span className="col-span-12 text-2xl font-black tracking-tight md:col-span-5 md:text-4xl">{lang === "ru" ? item.titleRu : item.title}</span>
                <span className="col-span-12 text-base text-white/70 md:col-span-4">{lang === "ru" ? item.detailRu : item.detail}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Through my lens ── */}
        <section className="pb-20 md:pb-28">
          <SectionLabel>Through my lens</SectionLabel>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: EASE_OUT }}
            className="relative aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-sm"
          >
            <PhotoCarousel />
          </motion.div>
          <div className="mt-4 flex justify-end">
            <Link
              href="/photography"
              className="group flex items-center gap-2 py-2 text-base text-white/70 hover:text-white transition-colors"
            >
              {t("Full gallery")}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>

        <BigCta />
      </main>
      <Footer />
    </div>
  );
}
