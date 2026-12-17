import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Corners, Dock } from "@/components/Chrome"
import { profile } from "@/content/site"

const description =
  "Miesieduo Veria (Goofy) — developer of apps, games and websites, and a drummer, studying aviation in Almaty. Lyrelo, the Mies app suite, Orblume and more."

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: `${profile.name} — Developer & drummer`, template: `%s — ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title: `${profile.name} — Developer & drummer`,
    description,
    siteName: profile.name,
    images: [{ url: "/Miesieduoveria.png", width: 2080, height: 2048, alt: profile.name }],
  },
  twitter: { card: "summary_large_image", title: profile.name, description },
  icons: { icon: "/favicon.svg" },
}

export const viewport: Viewport = { themeColor: "#0A0A0A" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain min-h-screen bg-ink text-paper">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-14 focus:z-[70] focus:rounded focus:bg-paper focus:px-3 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Corners />
        <main id="main">{children}</main>
        <Dock />
      </body>
    </html>
  )
}
