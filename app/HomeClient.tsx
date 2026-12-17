"use client"

import dynamic from "next/dynamic"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { SplitHeading } from "@/components/Reveal"
import { profile, type Project } from "@/content/site"
import type { RingControl } from "@/components/three/RingScene"

/** Shimmering stand-in cards arranged on a CSS 3D ring while WebGL and textures load. */
function RingSkeleton() {
  const n = 10
  return (
    <div className="absolute inset-0 flex items-center justify-center [perspective:1400px]" aria-hidden>
      <div className="relative h-[230px] w-[170px] [transform-style:preserve-3d] [transform:rotateX(-8deg)]">
        {Array.from({ length: n }).map((_, i) => (
          <div
            key={i}
            className="skeleton absolute inset-0 rounded-lg border border-line"
            style={{ transform: `rotateY(${(i / n) * 360}deg) translateZ(430px)`, opacity: 0.85 }}
          />
        ))}
        <div className="skeleton absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </div>
    </div>
  )
}

const RingScene = dynamic(() => import("@/components/three/RingScene"), { ssr: false, loading: () => null })

const TAU = Math.PI * 2

export function HomeClient({ projects }: { projects: Project[] }) {
  const router = useRouter()
  const control = useRef<RingControl>({ target: 0, current: 0, hovered: null }).current
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(0)
  const drag = useRef<{ x: number; moved: number } | null>(null)
  const step = TAU / projects.length

  // follow which card is at the front
  useEffect(() => {
    let raf = 0
    const loop = () => {
      const i = (((Math.round(-control.current / step) % projects.length) + projects.length) % projects.length)
      setActive((a) => (a === i ? a : i))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [control, step, projects.length])

  const focus = useCallback(
    (i: number) => {
      // nearest rotation that brings card i to the front
      const want = -i * step
      const k = Math.round((control.target - want) / TAU)
      control.target = want + k * TAU
    },
    [control, step],
  )

  const open = useCallback(
    (i: number) => {
      if (drag.current && drag.current.moved > 6) return
      router.push(`/work/${projects[i].slug}`)
    },
    [router, projects],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") control.target -= step
      if (e.key === "ArrowLeft") control.target += step
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [control, step])

  return (
    <div
      className="fixed inset-0 touch-none select-none overflow-hidden"
      onWheel={(e) => (control.target -= (e.deltaY + e.deltaX) * 0.0022)}
      onPointerDown={(e) => (drag.current = { x: e.clientX, moved: 0 })}
      onPointerMove={(e) => {
        if (!drag.current || e.buttons === 0) return
        const dx = e.clientX - drag.current.x
        drag.current.x = e.clientX
        drag.current.moved += Math.abs(dx)
        control.target += dx * 0.0065
      }}
      onPointerUp={() => setTimeout(() => (drag.current = null), 0)}
    >
      {/* soft vignette + warm floor glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,rgba(164,113,72,0.22),transparent_55%)]" />

      <div className="absolute inset-0">
        {!ready && <RingSkeleton />}
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ duration: 1.2 }}>
          <RingScene projects={projects} control={control} onOpen={open} onReady={() => setReady(true)} />
        </motion.div>
      </div>

      {/* Name, top-left under the wordmark */}
      <div className="pointer-events-none absolute left-5 top-20 mix-blend-difference md:left-8 md:top-24">
        <SplitHeading
          className="text-[17vw] font-semibold leading-[0.8] tracking-[-0.06em] text-paper md:text-[9.5vw]"
          lines={[profile.name.split(" ")[0], <span key="v" className="ital pl-[0.06em] text-[1.06em]">Veria</span>]}
        />
        <motion.p
          className="mt-5 max-w-[19rem] text-[15px] leading-snug text-paper/80 md:max-w-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          Developer <span className="ital text-lg">&amp;</span> drummer. I build apps, games and websites — currently studying aviation in Almaty.
        </motion.p>
      </div>

      {/* Index list, right edge */}
      <motion.ol
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 lg:block"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.9 }}
      >
        <li className="label mb-4">Index — {String(projects.length).padStart(2, "0")}</li>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => (i === active ? router.push(`/work/${p.slug}`) : focus(i))}
              className={`group flex w-56 items-baseline gap-3 py-[3px] text-left transition-colors ${i === active ? "text-paper" : "text-dim hover:text-paper"}`}
            >
              <span className={`font-mono text-[10px] ${i === active ? "text-signal" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`text-[15px] transition-transform duration-300 ${i === active ? "translate-x-1.5 font-medium" : "group-hover:translate-x-1"}`}>{p.title}</span>
            </button>
          </li>
        ))}
      </motion.ol>

      {/* Phones and tablets: which card is at the front, and a way in */}
      <div className="absolute inset-x-0 bottom-[104px] flex items-end justify-between gap-4 px-5 lg:hidden">
        <div className="min-w-0">
          <p className="label">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · swipe to spin
          </p>
          <p className="mt-1 truncate text-2xl font-medium tracking-tight">{projects[active].title}</p>
        </div>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => router.push(`/work/${projects[active].slug}`)}
          className="shrink-0 rounded-full border border-paper/40 px-4 py-2 text-sm active:bg-paper active:text-ink"
        >
          Open <span className="ital">→</span>
        </button>
      </div>

      <p className="label absolute bottom-28 left-8 hidden normal-case tracking-normal lg:block">
        Scroll or drag to spin · click a card to open
      </p>
    </div>
  )
}
