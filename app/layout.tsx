import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Nav } from "@/components/Nav"
import { Footer } from "@/components/Footer"
import { profile } from "@/content/site"

const description =
  "Miesieduo Veria (Goofy) — developer of apps, games and websites, drummer, and aviation student in Almaty. Lyrelo, the Mies app suite, Orblume and more."

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: `${profile.name} — Developer, drummer, future pilot`, template: `%s — ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title: `${profile.name} — Developer, drummer, future pilot`,
    description,
    siteName: profile.name,
    images: [{ url: "/Miesieduoveria.png", width: 2080, height: 2048, alt: profile.name }],
  },
  twitter: { card: "summary_large_image", title: profile.name, description },
  icons: { icon: "/favicon.svg" },
}

export const viewport: Viewport = { themeColor: "#0E0D0B" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-paper">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-paper focus:px-3 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
