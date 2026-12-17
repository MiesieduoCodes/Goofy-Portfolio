import Link from "next/link"
import { profile } from "@/content/site"

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="label mb-4">Say hello</p>
          <a
            href={`mailto:${profile.email}`}
            className="text-2xl font-semibold tracking-tight underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-signal md:text-4xl"
          >
            {profile.email}
          </a>
        </div>
        <div className="md:col-span-3">
          <p className="label mb-4">Elsewhere</p>
          <ul className="space-y-2">
            {profile.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-dim transition-colors hover:text-paper">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="label mb-4">Based in</p>
          <p className="text-dim">{profile.location}</p>
          <p className="label mt-8">© {new Date().getFullYear()} {profile.name}</p>
          <Link href="/" className="label mt-2 inline-block hover:text-paper">Back to the top ↑</Link>
        </div>
      </div>
    </footer>
  )
}
