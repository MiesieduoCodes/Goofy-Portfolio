import type { Metadata } from "next"
import Image from "next/image"
import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"
import { about, logbook, profile, tools } from "@/content/site"

export const metadata: Metadata = {
  title: "About",
  description: "Developer, drummer and aviation student in Almaty, Kazakhstan.",
}

export default function AboutPage() {
  return (
    <div className="page pt-14 md:pt-20">
      <p className="label">About</p>
      <div className="mt-8 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1 className="text-5xl font-bold leading-[0.95] tracking-[-0.035em] md:text-7xl">
            Hi, I&apos;m Goofy<span className="text-signal">.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-2xl font-medium leading-snug tracking-tight md:text-3xl">{about.lead.replace(/^I'm Goofy — /, "I'm ")}</p>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">{p}</p>
          ))}
        </div>
        <figure className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line">
            <Image src="/IMG_6959.JPG" alt={`${profile.name} at his laptop`} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover grayscale" priority />
          </div>
          <figcaption className="label mt-3 flex justify-between">
            <span>{profile.fullName}</span>
            <span>{profile.location}</span>
          </figcaption>
        </figure>
      </div>

      <section className="mt-28">
        <SectionHead index="01" title="Logbook" />
        <ol className="mt-4">
          {logbook.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 0.03}>
              <li className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:items-baseline">
                <span className="label md:col-span-2">{entry.when}</span>
                <span className="text-xl font-semibold tracking-tight md:col-span-4">{entry.title}</span>
                <span className="text-dim md:col-span-6">{entry.detail}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mt-28">
        <SectionHead index="02" title="Toolbox" />
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {Object.entries(tools).map(([group, list]) => (
            <div key={group} className="rounded-xl border border-line bg-panel p-6">
              <p className="label text-signal">{group}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {list.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
