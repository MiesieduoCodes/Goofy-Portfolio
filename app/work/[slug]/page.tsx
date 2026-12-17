import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ProjectArt } from "@/components/ProjectArt"
import { ProjectCard } from "@/components/ProjectCard"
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
    { k: "Type", v: kindLabel[project.kind].replace(/s$/, "") },
    ...(project.year ? [{ k: "Year", v: project.year }] : []),
    { k: "Built with", v: project.stack.join(", ") },
  ]

  return (
    <article className="page pt-10 md:pt-14">
      <Link href={`/work?kind=${project.kind}`} className="label hover:text-paper">← {kindLabel[project.kind]}</Link>
      <h1 className="mt-6 text-5xl font-bold leading-[0.95] tracking-[-0.035em] md:text-8xl">{project.title}</h1>
      <p className="mt-5 max-w-2xl text-xl text-dim md:text-2xl">{project.tagline}</p>

      <ProjectArt project={project} className="mt-12 aspect-[16/9] rounded-2xl border border-line md:aspect-[21/9]" />

      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <dl className="md:col-span-4">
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
              className="mt-6 inline-flex rounded-full bg-paper px-6 py-3 font-medium text-ink transition-colors hover:bg-signal"
            >
              {project.link.label} ↗
            </a>
          )}
        </dl>
        <div className="md:col-span-8">
          <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">{project.summary}</p>
          {project.highlights && (
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-lg border border-line bg-panel px-4 py-3">
                  <span className="text-signal" aria-hidden>✦</span>
                  {h}
                </li>
              ))}
            </ul>
          )}
          {project.note && <p className="label mt-8 normal-case tracking-normal">{project.note}</p>}
        </div>
      </div>

      <div className="mt-24 border-t border-line pt-8">
        <p className="label mb-6">Next project</p>
        <div className="max-w-md">
          <ProjectCard project={next} />
        </div>
      </div>
    </article>
  )
}
