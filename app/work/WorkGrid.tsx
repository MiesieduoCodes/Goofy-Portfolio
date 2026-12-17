"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { ProjectCard } from "@/components/ProjectCard"
import { kindLabel, projects, type ProjectKind } from "@/content/site"

const filters: { key: "all" | ProjectKind; label: string }[] = [
  { key: "all", label: "All" },
  { key: "app", label: kindLabel.app },
  { key: "game", label: kindLabel.game },
  { key: "web", label: kindLabel.web },
]

export function WorkGrid() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const raw = params.get("kind")
  const active = filters.some((f) => f.key === raw) ? (raw as "all" | ProjectKind) : "all"
  const shown = active === "all" ? projects : projects.filter((p) => p.kind === active)

  const choose = (key: string) => router.replace(key === "all" ? pathname : `${pathname}?kind=${key}`, { scroll: false })

  return (
    <>
      <div className="mt-12 flex flex-wrap gap-2 border-b border-line pb-6" role="group" aria-label="Filter projects">
        {filters.map((f) => {
          const count = f.key === "all" ? projects.length : projects.filter((p) => p.kind === f.key).length
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active === f.key}
              onClick={() => choose(f.key)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                active === f.key ? "border-paper bg-paper text-ink" : "border-line text-dim hover:border-paper hover:text-paper"
              }`}
            >
              {f.label} <span className="ml-1 font-mono text-xs opacity-60">{count}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  )
}
