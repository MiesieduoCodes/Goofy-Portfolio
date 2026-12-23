"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { INTRO_DONE_EVENT, isIntroDone } from "@/lib/intro";
import { useLang } from "@/lib/i18n";
import { STAGE_APPS, type StageApp } from "@/lib/own-projects";
import type { AppsScene } from "./apps-scene";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const STEPS = STAGE_APPS.length;
// Scroll distance after the first screen, in screens. A little extra lets the last app rest.
const SCREENS = STEPS + 0.35;

// True once the intro overlay starts revealing the page
function useIntroDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (isIntroDone()) {
      setDone(true);
      return;
    }
    const onDone = () => setDone(true);
    window.addEventListener(INTRO_DONE_EVENT, onDone);
    // Fallback in case the intro never mounts
    const fallback = setTimeout(onDone, 4500);
    return () => {
      window.removeEventListener(INTRO_DONE_EVENT, onDone);
      clearTimeout(fallback);
    };
  }, []);
  return done;
}

// An app's name and text. Its position and opacity come straight from the scroll,
// so the words travel with the phones instead of switching.
function AppPanel({ app, index, step, current, still }: { app: StageApp; index: number; step: MotionValue<number>; current: boolean; still: boolean }) {
  const { t } = useLang();
  const offset = useTransform(step, (s) => index + 1 - s);
  const opacity = useTransform(offset, [-0.56, -0.22, 0.22, 0.56], [0, 1, 1, 0]);
  const y = useTransform(offset, (d) => (still ? "0vh" : `${(d * 34).toFixed(2)}vh`));
  return (
    <motion.article aria-hidden={!current} style={{ opacity, y }} className="col-start-1 row-start-1">
      <h2 className="text-[15vw] font-black leading-[0.9] tracking-[-0.035em] md:text-[10vw]">{app.title}</h2>
      <p className="mt-4 max-w-[46ch] text-[0.95rem] leading-normal text-white/80 md:mt-7 md:text-xl md:leading-relaxed">{t(app.text)}</p>
      <p className="mt-2 text-base text-umber-300 md:mt-5 md:text-lg">{t(app.status)}</p>
    </motion.article>
  );
}

// First screen and app showcase in one: the phones stay put while the page scrolls,
// turning from the opening view through each app.
export function AppsStage() {
  const { t, lang } = useLang();
  const ready = useIntroDone();
  const still = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<AppsScene | null>(null);
  const langRef = useRef(lang);
  langRef.current = lang;
  // -1 is the opening view, 0–3 the apps
  const [active, setActive] = useState(-1);
  const [noWebgl, setNoWebgl] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const step = useTransform(scrollYProgress, (p) => Math.min(STEPS, p * SCREENS));
  const heroOpacity = useTransform(step, [0, 0.45], [1, 0]);
  const nameY = useTransform(step, [0, 0.7], ["0%", "-60%"]);
  const brown = useTransform(step, [0.3, 1], [0, 1]);

  useMotionValueEvent(step, "change", (s) => {
    sceneRef.current?.setStep(s);
    setActive(s < 0.5 ? -1 : Math.min(STEPS - 1, Math.round(s) - 1));
  });

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    let inView: IntersectionObserver | undefined;
    import("./apps-scene")
      .then(({ createAppsScene }) => {
        const canvas = canvasRef.current;
        if (cancelled || !canvas) return;
        const scene = createAppsScene(canvas, { lang: langRef.current, still, screenshots: STAGE_APPS.map((app) => app.screenshot) });
        sceneRef.current = scene;
        scene.setStep(step.get());
        // Only draw while the section is on screen
        inView = new IntersectionObserver(([entry]) => scene.setActive(entry.isIntersecting));
        inView.observe(canvas);
      })
      .catch((error) => {
        console.warn("3D view unavailable, showing pictures instead:", error);
        if (!cancelled) setNoWebgl(true);
      });
    return () => {
      cancelled = true;
      inView?.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [ready, still, step]);

  useEffect(() => sceneRef.current?.setLang(lang), [lang]);

  const goTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i + 1) * window.innerHeight, behavior: still ? "auto" : "smooth" });
  };

  const inApps = active >= 0;
  const shown = STAGE_APPS[Math.max(0, active)];

  return (
    <section
      ref={sectionRef}
      className="relative bg-black text-white"
      style={{ height: `${(SCREENS + 1) * 100}svh` }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        sceneRef.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div aria-hidden style={{ opacity: brown }} className="absolute inset-0 bg-umber-900" />

        {/* The name sits behind the phones */}
        <motion.h1
          style={{ y: nameY, opacity: heroOpacity }}
          className="absolute inset-x-0 bottom-0 select-none px-6 pb-8 md:px-10 md:pb-9"
        >
          <motion.span
            className="block font-black leading-[0.82] tracking-[-0.045em] text-[18vw] md:whitespace-nowrap md:text-[12.6vw]"
            initial={{ opacity: 0, y: 40 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.35 }}
          >
            Miesieduo Veria
          </motion.span>
        </motion.h1>

        {noWebgl ? (
          <div className="absolute inset-x-6 top-28 h-[42svh] overflow-hidden rounded-[2rem] md:inset-x-auto md:right-10 md:top-32 md:h-[60svh] md:w-[48vw]">
            <Image key={shown.id} src={shown.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        ) : (
          <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
        )}

        {/* Opening view */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className={`absolute inset-x-6 top-32 md:inset-x-10 md:top-40 ${inApps ? "invisible" : ""}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <p className="max-w-[17ch] text-[1.75rem] font-medium leading-[1.12] tracking-tight md:max-w-[15ch] md:text-[3.4vw]">
              {t("I build websites and mobile apps for small businesses.")}
            </p>
            <p className="mt-4 text-base text-white/70 md:mt-6 md:text-lg">{t("Based in Almaty, working worldwide.")}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-9">
              <Link
                href="/contact"
                className="rounded-full bg-white px-6 py-3 text-base font-semibold text-black transition-colors hover:bg-umber-300"
              >
                {t("Get in touch")}
              </Link>
              <button
                type="button"
                onClick={() => goTo(0)}
                className="rounded-full border border-white/35 bg-transparent px-6 py-3 text-base font-semibold text-white transition-colors hover:border-white"
              >
                {t("See my apps")}
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* One panel per app, stacked; each drifts through as the page scrolls */}
        <div className={`absolute inset-x-6 bottom-20 md:inset-x-10 md:bottom-auto md:top-1/2 md:w-[37vw] md:-translate-y-1/2 ${inApps ? "" : "pointer-events-none"}`}>
          <div className="grid items-end md:items-center">
            {STAGE_APPS.map((app, i) => (
              <AppPanel key={app.id} app={app} index={i} step={step} current={active === i} still={still} />
            ))}
          </div>
        </div>

        {/* Jump between apps */}
        <nav
          aria-label={t("My apps")}
          className={`absolute inset-x-6 bottom-5 flex gap-5 transition-opacity duration-300 md:inset-x-10 md:bottom-10 md:gap-8 ${inApps ? "" : "invisible opacity-0"}`}
        >
          {STAGE_APPS.map((app, i) => (
            <button
              key={app.id}
              type="button"
              aria-current={active === i || undefined}
              onClick={() => goTo(i)}
              className={`rounded-none border-b-2 bg-transparent px-0 py-1.5 text-base font-semibold transition-colors md:text-lg ${
                active === i ? "border-white text-white" : "border-transparent text-white/70 hover:text-white"
              }`}
            >
              {app.title}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
