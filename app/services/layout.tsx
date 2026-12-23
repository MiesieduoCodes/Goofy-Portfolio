import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, mobile apps, games and design for small businesses — and how we'd work together.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
