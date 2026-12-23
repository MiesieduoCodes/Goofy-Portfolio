import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mobile Apps",
  description: "Android and cross-platform mobile apps.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
