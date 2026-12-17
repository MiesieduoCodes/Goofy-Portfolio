import type { Metadata } from "next"
import { Suspense } from "react"
import { WorkIndex } from "./WorkIndex"

export const metadata: Metadata = {
  title: "Work",
  description: "Apps, games and websites by Miesieduo Veria — Lyrelo, the Mies suite, Orblume, Kawaii Survivor and client sites.",
}

export default function WorkPage() {
  return (
    <Suspense>
      <WorkIndex />
    </Suspense>
  )
}
