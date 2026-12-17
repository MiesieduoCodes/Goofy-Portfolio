"use client"

import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion"
import { ProjectArt } from "@/components/ProjectArt"
import { SplitHeading } from "@/components/Reveal"
import { kindLabel, projects, type ProjectKind } from "@/content/site"

const filters: { key: "all" | ProjectKind; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "app", label: kindLabel.app },
  { key: "game", label: kindLabel.game },
  { key: "web", label: kindLabel.web },
]

export function WorkIndex() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const raw = params.get("kind")
  const active = filters.some((f) => f.key === raw) ? (raw as "all" | ProjectKind) : "all"
  const shown = active === "all" ? projects : projects.filter((p) => p.kind === active)
  const [hover, setHover] = useState<string | null>(null)

  // floating preview chases the cursor
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.6 })
  const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.6 })
  const hovered = projects.find((p) => p.slug === hover)

  return (
    <div
      className="page pb-40 pt-28 md:pt-36"
      onMouseMove={(e) => {
        mx.set(e.clientX)
        my.set(e.clientY)
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SplitHeading
          className="text-[18vw] font-semibold leading-[0.82] tracking-[-0.06em] md:text-[11vw]"
          lines={["Selected", <span key="w" className="ital">work</span>]}
        />
        <div className="flex flex-col items-start gap-1 md:items-end" role="group" aria-label="Filter projects">
          {filters.map((f) => {
            const count = f.key === "all" ? projects.length : projects.filter((p) => p.kind === f.key).length
            const on = active === f.key
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={on}
                onClick={() => router.replace(f.key === "all" ? pathname : `${pathname}?kind=${f.key}`, { scroll: false })}
                className={`group flex items-baseline gap-2 text-2xl tracking-tight transition-colors md:text-3xl ${on ? "text-paper" : "text-dim hover:text-paper"}`}
              >
                <span className={on ? "ital text-signal" : ""}>{f.label}</span>
                <sup className="font-mono text-[11px]">{String(count).padStart(2, "0")}</sup>
              </button>
            )
          })}
        </div>
      </div>

      <ol className="mt-16 border-t border-line md:mt-24" onMouseLeave={() => setHover(null)}>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-line"
            >
              <Link
                href={`/work/${p.slug}`}
                onMouseEnter={() => setHover(p.slug)}
                className={`group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 transition-colors md:grid-cols-[4rem_1fr_10rem_6rem_2rem] md:py-7 ${
                  hover && hover !== p.slug ? "text-paper/25" : "text-paper"
                }`}
              >
                <span className="font-mono text-xs text-dim">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
                <span className="flex items-center gap-4">
                  <ProjectArt project={p} className="h-14 w-20 shrink-0 rounded md:hidden" sizes="80px" />
                  <span className="text-3xl font-medium tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 md:text-5xl xl:text-6xl">
                    {p.title}
                    <span className="ital hidden text-[0.8em] text-dim md:inline"> — {p.tagline.replace(/\.$/, "")}</span>
                  </span>
                </span>
                <span className="label hidden md:block">{kindLabel[p.kind].replace(/s$/, "")}</span>
                <span className="label hidden md:block">{p.year ?? "Client"}</span>
                <span className="ital text-2xl text-dim transition-all group-hover:-rotate-45 group-hover:text-signal">→</span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      {/* cursor preview (desktop only) */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{ x, y }}
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              key={hovered.slug}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-6 top-6"
            >
              <ProjectArt project={hovered} className="h-[240px] w-[340px] rounded-lg border border-line shadow-2xl" sizes="340px" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
