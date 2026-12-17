import type { Metadata } from "next"
import { InfiniteCanvas } from "./InfiniteCanvas"

export const metadata: Metadata = {
  title: "Canvas",
  description: "Photographs by Miesieduo Veria — an endless canvas to drag around.",
}

export default function PhotographyPage() {
  return <InfiniteCanvas />
}
