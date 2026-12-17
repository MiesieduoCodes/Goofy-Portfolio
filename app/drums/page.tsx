import type { Metadata } from "next"
import { DrumSequencer } from "@/components/drum-sequencer"
import { drums } from "@/content/site"

export const metadata: Metadata = {
  title: "Drums",
  description: "Miesieduo Veria is a drummer. Play with a little step sequencer.",
}

export default function DrumsPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <p className="label">Drums</p>
      <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.035em] md:text-7xl">
        {drums.lead}
      </h1>
      <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-dim">
        {drums.paragraphs.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </div>
      <div className="mt-14">
        <DrumSequencer />
      </div>
    </div>
  )
}
