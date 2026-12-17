"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion } from "framer-motion"
import { LoadImage } from "@/components/LoadImage"
import { about, logbook, profile, tools } from "@/content/site"

const Blob = dynamic(() => import("@/components/three/Blob"), {
  ssr: false,
  loading: () => <div className="skeleton absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40" />,
})

type Win = { id: string; title: string; x: string; y: string; w: string; body: ReactNode }

function useDesktop() {
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const set = () => setWide(mq.matches)
    set()
    mq.addEventListener("change", set)
    return () => mq.removeEventListener("change", set)
  }, [])
  return wide
}

function Window({ win, z, onFocus, drag, bounds, i }: { win: Win; z: number; onFocus: () => void; drag: boolean; bounds: React.RefObject<HTMLDivElement>; i: number }) {
  return (
    <motion.section
      drag={drag}
      dragMomentum={false}
      dragConstraints={bounds}
      dragElastic={0.05}
      onPointerDown={onFocus}
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
      whileDrag={{ scale: 1.015, boxShadow: "0 40px 80px rgba(0,0,0,0.6)" }}
      className={`overflow-hidden rounded-xl border border-line bg-[#121110]/90 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl ${drag ? "absolute" : "relative"}`}
      style={drag ? { left: win.x, top: win.y, width: win.w, zIndex: z } : undefined}
      aria-label={win.title}
    >
      <header className={`flex items-center gap-3 border-b border-line px-4 py-2.5 ${drag ? "cursor-grab active:cursor-grabbing" : ""}`}>
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-signal" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
        </span>
        <span className="label flex-1 text-center text-paper/70">{win.title}</span>
        <span className="w-10" />
      </header>
      <div>{win.body}</div>
    </motion.section>
  )
}

export function Desktop() {
  const wide = useDesktop()
  const bounds = useRef<HTMLDivElement>(null)

  const windows: Win[] = [
    {
      id: "about",
      title: "about.txt",
      x: "6%",
      y: "16%",
      w: "min(560px, 40vw)",
      body: (
        <div className="p-6 md:p-7">
          <h1 className="text-4xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-5xl">
            Hi, I&apos;m <span className="ital">Goofy</span>.
          </h1>
          <p className="mt-5 text-lg leading-snug">{about.lead.replace(/^I'm Goofy — /, "I'm ")}</p>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 16)} className="mt-4 leading-relaxed text-dim">{p}</p>
          ))}
        </div>
      ),
    },
    {
      id: "photo",
      title: "goofy.jpg",
      x: "50%",
      y: "10%",
      w: "min(300px, 22vw)",
      body: (
        <LoadImage src="/IMG_6959.JPG" alt={`${profile.name} at his laptop`} width={600} height={750} sizes="300px" wrapperClassName="aspect-[4/5]" className="h-full w-full object-cover grayscale" />
      ),
    },
    {
      id: "log",
      title: "logbook.log",
      x: "56%",
      y: "44%",
      w: "min(520px, 38vw)",
      body: (
        <ol className="max-h-[42vh] overflow-auto p-2 font-mono text-[12.5px]">
          {logbook.map((e) => (
            <li key={e.title} className="grid grid-cols-[4.5rem_1fr] gap-3 rounded px-3 py-2.5 hover:bg-paper/5">
              <span className="text-signal">{e.when}</span>
              <span>
                <span className="text-paper">{e.title}</span>
                <span className="block text-dim">{e.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: "tools",
      title: "toolbox",
      x: "76%",
      y: "12%",
      w: "min(300px, 21vw)",
      body: (
        <div className="space-y-4 p-5">
          {Object.entries(tools).map(([group, list]) => (
            <div key={group}>
              <p className="label">{group}</p>
              <p className="mt-1.5 text-sm leading-relaxed">{list.join(" · ")}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "links",
      title: "elsewhere",
      x: "22%",
      y: "66%",
      w: "min(330px, 24vw)",
      body: (
        <ul className="p-2">
          {profile.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noreferrer" onPointerDown={(e) => e.stopPropagation()} className="flex items-center justify-between rounded px-3 py-2 hover:bg-paper/5">
                <span>{s.label}</span>
                <span className="ital text-dim">↗</span>
              </a>
            </li>
          ))}
        </ul>
      ),
    },
  ]

  const [order, setOrder] = useState(windows.map((w) => w.id))
  const focus = (id: string) => setOrder((o) => [...o.filter((x) => x !== id), id])

  return (
    <div ref={bounds} className={wide ? "fixed inset-0 overflow-hidden" : "relative min-h-screen px-4 pb-36 pt-24"}>
      <div className={`pointer-events-none ${wide ? "absolute inset-0" : "fixed inset-0 opacity-60"}`}>
        <Blob />
      </div>
      <p className="pointer-events-none absolute bottom-28 left-8 hidden text-[12vw] font-semibold leading-none tracking-[-0.06em] text-paper/[0.04] lg:block">
        desktop
      </p>
      {wide && <p className="label absolute bottom-28 right-8">Drag the windows around</p>}
      <div className={wide ? "" : "relative space-y-5"}>
        {windows.map((w, i) => (
          <Window key={w.id} win={w} i={i} z={order.indexOf(w.id) + 1} onFocus={() => focus(w.id)} drag={wide} bounds={bounds} />
        ))}
      </div>
    </div>
  )
}
