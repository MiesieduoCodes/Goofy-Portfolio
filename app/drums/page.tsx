import type { Metadata } from "next"
import { DrumSequencer } from "@/components/drum-sequencer"
import { SplitHeading } from "@/components/Reveal"
import { drums } from "@/content/site"

export const metadata: Metadata = {
  title: "Drums",
  description: "Miesieduo Veria is a drummer. Play with a little step sequencer.",
}

export default function DrumsPage() {
  return (
    <div className="page overflow-hidden pb-40 pt-28 md:pt-36">
      <SplitHeading
        className="text-[17vw] font-semibold leading-[0.82] tracking-[-0.06em] md:text-[10vw]"
        lines={["Before code,", <span key="r" className="ital">there was rhythm.</span>]}
      />
      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <p className="label md:col-span-3">I&apos;m a drummer</p>
        <div className="space-y-5 text-xl leading-snug md:col-span-7">
          {drums.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </div>
      <div className="mt-16">
        <DrumSequencer />
      </div>
      <div className="mt-24 -mx-10 overflow-hidden border-y border-line py-6" aria-hidden>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-6xl font-semibold tracking-[-0.04em] text-paper/15">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-12">
              {["kick", "snare", "hi-hat", "tom", "ghost notes", "fills", "keep time"].map((w) => (
                <span key={w}>
                  {w} <span className="ml-10 inline-block h-3 w-3 rounded-full bg-signal/60 align-middle" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
