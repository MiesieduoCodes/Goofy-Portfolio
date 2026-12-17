import type { Metadata } from "next"
import { Gallery } from "./Gallery"

export const metadata: Metadata = {
  title: "Photography",
  description: "Photographs by Miesieduo Veria.",
}

export default function PhotographyPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <p className="label">Photography</p>
      <h1 className="mt-4 text-5xl font-bold leading-[0.95] tracking-[-0.035em] md:text-7xl">
        Through the lens<span className="text-signal">.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-dim">People and places I&apos;ve photographed. Tap a picture to see it bigger.</p>
      <Gallery />
    </div>
  )
}
