import Link from "next/link"

export default function NotFound() {
  return (
    <div className="page flex min-h-[60vh] flex-col justify-center pt-20">
      <p className="label text-signal">Error 404 · Off course</p>
      <h1 className="mt-4 text-6xl font-bold tracking-[-0.04em] md:text-8xl">Lost the runway.</h1>
      <p className="mt-6 max-w-md text-lg text-dim">This page doesn&apos;t exist, or it moved when the site was rebuilt.</p>
      <Link href="/" className="mt-10 w-fit rounded-full bg-paper px-6 py-3 font-medium text-ink hover:bg-signal">Back to home</Link>
    </div>
  )
}
