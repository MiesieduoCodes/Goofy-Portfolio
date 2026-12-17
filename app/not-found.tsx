import Link from "next/link"

export default function NotFound() {
  return (
    <div className="page flex min-h-screen flex-col justify-center pb-32">
      <p className="label">Error 404</p>
      <h1 className="mt-4 text-[22vw] font-semibold leading-[0.8] tracking-[-0.06em] md:text-[14vw]">
        Nothing <span className="ital">here.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-dim">This page doesn&apos;t exist, or it moved when the site was rebuilt.</p>
      <Link href="/" className="mt-10 w-fit rounded-full border border-paper px-6 py-3 hover:bg-paper hover:text-ink">Back to the index</Link>
    </div>
  )
}
