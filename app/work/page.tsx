import type { Metadata } from "next"
import { Suspense } from "react"
import { WorkGrid } from "./WorkGrid"

export const metadata: Metadata = {
  title: "Work",
  description: "Apps, games and websites by Miesieduo Veria — Lyrelo, the Mies suite, Orblume, Kawaii Survivor and client sites.",
}

export default function WorkPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <p className="label">Work</p>
      <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.035em] md:text-7xl">
        Things I&apos;ve built<span className="text-signal">.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-dim">My own apps and games, and websites for clients. Pick a category, or browse it all.</p>
      <Suspense>
        <WorkGrid />
      </Suspense>
    </div>
  )
}
