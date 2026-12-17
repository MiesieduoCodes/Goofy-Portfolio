import Image from "next/image"
import Link from "next/link"
import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"
import { ProjectCard } from "@/components/ProjectCard"
import { logbook, profile, projects } from "@/content/site"

export default function Home() {
  const featured = projects.filter((p) => p.featured)
  const sites = projects.filter((p) => p.kind === "web").slice(0, 3)

  return (
    <>
      {/* Hero: a flight strip, then the name */}
      <section className="page pt-10 md:pt-16">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-line px-5 py-2.5 md:rounded-full">
          <span className="label flex items-center gap-2 text-paper">
            <span className="h-2 w-2 animate-blink rounded-full bg-signal" aria-hidden />
            {profile.status}
          </span>
          <span className="label">{profile.location}</span>
          <span className="label hidden md:inline">43.24° N · 76.89° E</span>
        </div>

        <div className="mt-12 grid items-end gap-10 md:mt-20 md:grid-cols-12">
          <div className="md:col-span-8">
            <h1 className="text-[15vw] font-bold leading-[0.86] tracking-[-0.045em] md:text-[8.2vw] xl:text-[118px]">
              Miesieduo
              <br />
              <span className="text-dim">Veria</span>
            </h1>
            <p className="mt-8 flex flex-wrap gap-x-4 gap-y-1 text-xl font-medium md:text-2xl">
              {profile.roles.map((role, i) => (
                <span key={role} className="flex items-center gap-4">
                  {i > 0 && <span className="text-signal" aria-hidden>/</span>}
                  {role}
                </span>
              ))}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-dim">{profile.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/work" className="rounded-full bg-paper px-6 py-3 font-medium text-ink transition-colors hover:bg-signal">
                See the work
              </Link>
              <Link href="/contact" className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-paper">
                Get in touch
              </Link>
            </div>
          </div>
          <div className="md:col-span-4">
            <figure className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line">
              <Image src="/Miesieduoveria.png" alt={`Portrait of ${profile.name}`} fill priority sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-[50%_30%] grayscale" />
              <figcaption className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-ink via-ink/70 to-transparent p-4 pt-12">
                <span className="label text-paper">Goofy</span>
                <span className="label text-paper">Est. 2022</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Horizon line */}
        <div className="relative mt-16 h-px overflow-hidden bg-line" aria-hidden>
          <div className="absolute inset-y-0 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-signal to-transparent" />
        </div>
      </section>

      {/* Selected work */}
      <section className="page mt-20 md:mt-28">
        <SectionHead index="01" title="Selected work" href="/work" linkLabel="All work" />
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} large />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Client websites */}
      <section className="page mt-28">
        <SectionHead index="02" title="Websites for clients" href="/work?kind=web" linkLabel="All websites" />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {sites.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Logbook preview */}
      <section className="page mt-28">
        <SectionHead index="03" title="Logbook" href="/about" linkLabel="About me" />
        <ol className="mt-6">
          {logbook.slice(0, 4).map((entry) => (
            <li key={entry.title} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:items-baseline">
              <span className="label md:col-span-2">{entry.when}</span>
              <span className="text-xl font-semibold tracking-tight md:col-span-4">{entry.title}</span>
              <span className="text-dim md:col-span-6">{entry.detail}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Off the screen */}
      <section className="page mt-28">
        <SectionHead index="04" title="Off the screen" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Link href="/photography" className="group relative block aspect-[16/10] overflow-hidden rounded-xl border border-line">
            <Image src="/images/IMG_20240322_160418_515.jpg" alt="A photograph from Goofy's camera" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
            <div className="absolute bottom-0 p-6">
              <p className="label text-paper">Photography</p>
              <p className="mt-1 text-2xl font-semibold">Through the lens →</p>
            </div>
          </Link>
          <Link href="/drums" className="group relative flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-xl border border-line bg-panel p-6">
            <div className="absolute inset-x-6 top-6 flex items-end gap-1.5" aria-hidden>
              {[3, 7, 4, 9, 5, 8, 3, 10, 6, 4, 8, 5, 9, 3, 6, 7].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-signal/70 transition-all duration-500 group-hover:bg-signal" style={{ height: `${h * 12}px` }} />
              ))}
            </div>
            <p className="label text-paper">Drums</p>
            <p className="mt-1 text-2xl font-semibold">Keeping time →</p>
          </Link>
        </div>
      </section>
    </>
  )
}
