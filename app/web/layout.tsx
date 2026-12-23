import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Web Development",
  description: "Fast, phone-friendly websites for small businesses.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
