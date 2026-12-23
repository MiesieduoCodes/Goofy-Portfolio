import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Drums",
  description: "I'm a drummer. Try the drum machine in your browser.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
