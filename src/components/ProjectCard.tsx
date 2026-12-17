import Link from "next/link"
import { kindLabel, type Project } from "@/content/site"
import { ProjectArt } from "./ProjectArt"

/** A project in the grid: artwork, then a logbook line of facts. */
export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <ProjectArt project={project} className={`rounded-xl border border-line ${large ? "aspect-[4/3]" : "aspect-[4/3]"}`} />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className={`${large ? "text-2xl md:text-3xl" : "text-xl"} font-semibold tracking-tight`}>
          {project.title}
          <span className="ml-2 inline-block text-signal opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">→</span>
        </h3>
        <span className="label shrink-0">
          {kindLabel[project.kind].replace(/s$/, "")}
          {project.year ? ` · ${project.year}` : ""}
        </span>
      </div>
      <p className="mt-1 text-dim">{project.tagline}</p>
    </Link>
  )
}
