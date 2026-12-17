import Link from "next/link"

/** A logbook-style section header: index, title, optional link on the right. */
export function SectionHead({ index, title, href, linkLabel }: { index: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="rule flex items-end justify-between gap-6 pt-5">
      <div className="flex items-baseline gap-4">
        <span className="label text-signal">{index}</span>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="label shrink-0 hover:text-paper">
          {linkLabel ?? "See all"} →
        </Link>
      )}
    </div>
  )
}
