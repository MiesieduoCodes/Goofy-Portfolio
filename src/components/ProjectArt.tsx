import type { Project } from "@/content/site"
import { artSvg } from "@/lib/art"
import { LoadImage } from "./LoadImage"

/** Client websites show their real screenshot; apps and games show a drawn motif. */
export function ProjectArt({ project, className = "", sizes = "(max-width: 768px) 100vw, 50vw" }: { project: Project; className?: string; sizes?: string }) {
  if (project.image) {
    return (
      <LoadImage
        src={project.image}
        alt={`${project.title} website`}
        fill
        sizes={sizes}
        wrapperClassName={`bg-panel ${className}`}
        className="object-cover object-top grayscale-[35%]"
      />
    )
  }
  return (
    <div
      className={`relative overflow-hidden bg-panel ${className}`}
      style={{ backgroundImage: "radial-gradient(rgba(242,238,232,0.09) 1px, transparent 1.2px)", backgroundSize: "16px 16px" }}
      role="img"
      aria-label={`${project.title} artwork`}
    >
      <div className="absolute inset-0 flex items-center justify-center [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: artSvg(project.slug) }} />
    </div>
  )
}
