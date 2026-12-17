"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { LoadImage } from "@/components/LoadImage"
import { photos } from "@/content/site"

// One "block" of the canvas; it repeats forever in every direction.
const BW = 2100
const BH = 1680
const COLS = 5
const ROWS = 3

type Tile = { kind: "photo"; i: number; x: number; y: number; w: number; h: number; depth: number } | { kind: "note"; x: number; y: number }

function layout(): Tile[] {
  let s = 11
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const cw = BW / COLS
  const ch = BH / ROWS
  const tiles: Tile[] = []
  let n = 0
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const cell = r * COLS + c
      if (cell === 6) {
        tiles.push({ kind: "note", x: c * cw + 40, y: r * ch + 150 })
        continue
      }
      if (cell === 7) continue
      const p = photos[n % photos.length]
      const depth = 0.8 + rnd() * 0.45
      let w = Math.round((170 + rnd() * 80) * depth)
      let h = Math.round((w * p.h) / p.w)
      if (h > ch - 70) {
        h = ch - 70
        w = Math.round((h * p.w) / p.h)
      }
      tiles.push({ kind: "photo", i: n % photos.length, w, h, depth, x: c * cw + rnd() * (cw - w - 40) + 20, y: r * ch + 20 + rnd() * Math.max(10, ch - h - 60) })
      n++
    }
  return tiles
}

export function InfiniteCanvas() {
  const tiles = useMemo(layout, [])
  const layer = useRef<HTMLDivElement>(null)
  const plane = useRef<HTMLDivElement>(null)
  const state = useRef({ x: 0, y: -360, vx: 0, vy: 0, dragging: false, lastX: 0, lastY: 0, moved: 0 })
  const [open, setOpen] = useState<number | null>(null)
  const [hint, setHint] = useState(true)

  // start with the title card in view
  useEffect(() => {
    const left = Math.max(20, window.innerWidth / 2 - 220)
    state.current.x = left - (BW / COLS + 40)
    state.current.y = window.innerHeight * 0.28 - (BH / ROWS + 150)
  }, [])

  // inertia + wrap loop
  useEffect(() => {
    let raf = 0
    const loop = () => {
      const s = state.current
      if (!s.dragging) {
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.93
        s.vy *= 0.93
      }
      const wx = ((s.x % BW) + BW) % BW
      const wy = ((s.y % BH) + BH) % BH
      if (layer.current) layer.current.style.transform = `translate3d(${wx - BW}px, ${wy - BH}px, 0)`
      // the whole plane tilts with speed, like paper being dragged
      const tx = Math.max(-8, Math.min(8, s.vy * 0.35))
      const ty = Math.max(-8, Math.min(8, -s.vx * 0.35))
      if (plane.current) plane.current.style.transform = `rotateX(${tx}deg) rotateY(${ty}deg) scale(${1 - Math.min(0.06, Math.hypot(s.vx, s.vy) * 0.002)})`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open === null) {
        const s = state.current
        if (e.key === "ArrowRight") s.vx -= 14
        if (e.key === "ArrowLeft") s.vx += 14
        if (e.key === "ArrowDown") s.vy -= 14
        if (e.key === "ArrowUp") s.vy += 14
        return
      }
      if (e.key === "Escape") setOpen(null)
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, step])

  return (
    <div
      className="fixed inset-0 cursor-grab touch-none select-none overflow-hidden active:cursor-grabbing [perspective:1600px]"
      onPointerDown={(e) => {
        const s = state.current
        s.dragging = true
        s.lastX = e.clientX
        s.lastY = e.clientY
        s.moved = 0
        s.vx = s.vy = 0
        ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
        setHint(false)
      }}
      onPointerMove={(e) => {
        const s = state.current
        if (!s.dragging) return
        const dx = e.clientX - s.lastX
        const dy = e.clientY - s.lastY
        s.x += dx
        s.y += dy
        s.vx = dx
        s.vy = dy
        s.moved += Math.abs(dx) + Math.abs(dy)
        s.lastX = e.clientX
        s.lastY = e.clientY
      }}
      onPointerUp={() => (state.current.dragging = false)}
      onPointerCancel={() => (state.current.dragging = false)}
      onWheel={(e) => {
        state.current.vx -= e.deltaX * 0.08
        state.current.vy -= e.deltaY * 0.08
        setHint(false)
      }}
    >
      <div ref={plane} className="absolute inset-0 will-change-transform [transform-style:preserve-3d]">
        <div ref={layer} className="absolute left-0 top-0 will-change-transform" style={{ width: BW * 3, height: BH * 3 }}>
          {[0, 1, 2].flatMap((cy) =>
            [0, 1, 2].map((cx) => (
              <div key={`${cx}-${cy}`} className="absolute" style={{ left: cx * BW, top: cy * BH, width: BW, height: BH }}>
                {tiles.map((t, k) =>
                  t.kind === "note" ? (
                    <div key={k} className="pointer-events-none absolute w-[340px] md:w-[420px]" style={{ left: t.x, top: t.y }}>
                      <p className="label">Canvas — {String(photos.length).padStart(2, "0")} photographs</p>
                      <p className="mt-3 text-6xl font-semibold md:text-7xl leading-[0.85] tracking-[-0.05em]">
                        Through <span className="ital">the lens</span>
                      </p>
                      <p className="mt-4 max-w-xs text-dim">People and places I&apos;ve photographed. Drag anywhere — it doesn&apos;t end.</p>
                    </div>
                  ) : (
                    <button
                      key={k}
                      type="button"
                      onClick={() => state.current.moved < 6 && setOpen(t.i)}
                      className="group absolute"
                      style={{ left: t.x, top: t.y, width: t.w, height: t.h, zIndex: Math.round(t.depth * 10) }}
                      aria-label={`Open photo ${t.i + 1} of ${photos.length}`}
                      tabIndex={cx === 1 && cy === 1 ? 0 : -1}
                    >
                      <LoadImage
                        src={photos[t.i].src}
                        alt=""
                        fill
                        draggable={false}
                        sizes={`${t.w}px`}
                        wrapperClassName="h-full w-full rounded-sm"
                        className="object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                      />
                      <span className="label absolute -bottom-6 left-0">{String(t.i + 1).padStart(3, "0")}</span>
                    </button>
                  ),
                )}
              </div>
            )),
          )}
        </div>
      </div>

      <AnimatePresence>
        {hint && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="pointer-events-none fixed left-1/2 top-1/2 z-40 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-center text-ink"
          >
            <span className="ital text-xl leading-tight">drag to<br />explore</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[58] flex cursor-default items-center justify-center bg-ink/95 p-4 backdrop-blur"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setOpen(null)}
          >
            <motion.div
              key={open}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[80vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <LoadImage key={photos[open].src} src={photos[open].src} alt={`Photo ${open + 1}`} fill sizes="100vw" wrapperClassName="absolute inset-0 mx-auto" className="object-contain" />
            </motion.div>
            <span className="label absolute left-1/2 top-6 -translate-x-1/2 text-paper">{String(open + 1).padStart(3, "0")} / {String(photos.length).padStart(3, "0")}</span>
            <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-5 top-16 rounded-full border border-line p-2 hover:border-paper"><X size={18} /></button>
            <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-line p-3 hover:border-paper"><ChevronLeft size={20} /></button>
            <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-line p-3 hover:border-paper"><ChevronRight size={20} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
