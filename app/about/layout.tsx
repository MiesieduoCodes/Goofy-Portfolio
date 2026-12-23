import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description: "Developer, photographer and drummer from Nigeria, living in Almaty. Background, disciplines, toolkit and experience.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
