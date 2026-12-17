import type { Metadata } from "next"
import { Desktop } from "./Desktop"

export const metadata: Metadata = {
  title: "About",
  description: "Developer and drummer in Almaty, Kazakhstan, studying aviation.",
}

export default function AboutPage() {
  return <Desktop />
}
