"use client"

import Image from "next/image"
import { useCallback, useEffect, useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { photos } from "@/content/site"

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null)
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, step])

  return (
    <>
      <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            className="group mb-4 block w-full overflow-hidden rounded-lg border border-line"
            aria-label={`Open photo ${i + 1} of ${photos.length}`}
          >
            <Image src={src} alt="" width={900} height={1200} sizes="(max-width: 640px) 100vw, 33vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setOpen(null)}>
          <div className="relative h-[85vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[open]} alt={`Photo ${open + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          <span className="label absolute left-5 top-5 text-paper">{open + 1} / {photos.length}</span>
          <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-full border border-line p-2 hover:border-paper"><X size={18} /></button>
          <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-line bg-ink/60 p-3 hover:border-paper"><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-line bg-ink/60 p-3 hover:border-paper"><ChevronRight size={20} /></button>
        </div>
      )}
    </>
  )
}
