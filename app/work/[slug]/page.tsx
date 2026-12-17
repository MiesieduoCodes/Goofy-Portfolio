import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ProjectArt } from "@/components/ProjectArt"
import { Reveal, SplitHeading } from "@/components/Reveal"
import { kindLabel, projects } from "@/content/site"

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) return {}
  return { title: project.title, description: project.tagline }
}

export default function ProjectPage({ params }: Props) {
  const index = projects.findIndex((p) => p.slug === params.slug)
  if (index < 0) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  const facts = [
    { k: "No.", v: String(index + 1).padStart(2, "0") },
    { k: "Type", v: kindLabel[project.kind].replace(/s$/, "") },
    { k: "Year", v: project.year ?? "Client work" },
    { k: "Built with", v: project.stack.join(", ") },
  ]

  return (
    <article className="pb-40 pt-28 md:pt-36">
      <div className="page">
        <Link href={`/work?kind=${project.kind}`} className="label hover:text-paper">← {kindLabel[project.kind]}</Link>
        <SplitHeading
          className="mt-6 text-[19vw] font-semibold leading-[0.82] tracking-[-0.06em] md:text-[12vw]"
          lines={[project.title]}
        />
        <p className="ital mt-4 text-3xl text-dim md:text-5xl">{project.tagline}</p>
      </div>

      <Reveal className="page mt-14">
        <ProjectArt project={project} className="aspect-[16/10] rounded-xl border border-line md:aspect-[21/9]" sizes="100vw" />
      </Reveal>

      <div className="page mt-16 grid gap-12 md:grid-cols-12">
        <dl className="grid grid-cols-2 gap-x-6 md:col-span-4 md:block">
          {facts.map((f) => (
            <div key={f.k} className="border-t border-line py-4">
              <dt className="label">{f.k}</dt>
              <dd className="mt-1">{f.v}</dd>
            </div>
          ))}
          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              className="col-span-2 mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-paper px-6 py-3 transition-colors hover:bg-paper hover:text-ink"
            >
              {project.link.label} <span className="ital">↗</span>
            </a>
          )}
        </dl>
        <div className="md:col-span-7 md:col-start-6">
          <Reveal>
            <p className="text-2xl leading-[1.35] tracking-tight md:text-[2rem]">{project.summary}</p>
          </Reveal>
          {project.highlights && (
            <ul className="mt-12 border-t border-line">
              {project.highlights.map((h, i) => (
                <li key={h} className="flex items-baseline gap-5 border-b border-line py-4 text-lg">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                  {h}
                </li>
              ))}
            </ul>
          )}
          {project.note && <p className="ital mt-8 text-xl text-dim">{project.note}</p>}
        </div>
      </div>

      <Link href={`/work/${next.slug}`} className="group mt-32 block border-y border-line">
        <div className="page flex items-end justify-between gap-6 py-10 md:py-14">
          <div>
            <p className="label">Next</p>
            <p className="mt-3 text-[14vw] font-semibold leading-[0.85] tracking-[-0.06em] transition-colors group-hover:text-signal md:text-[8vw]">{next.title}</p>
          </div>
          <span className="ital text-[10vw] leading-none text-dim transition-transform duration-500 group-hover:translate-x-3 md:text-[6vw]">→</span>
        </div>
      </Link>
    </article>
  )
}
