"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { profile } from "@/content/site"

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/photography", label: "Photos" },
  { href: "/drums", label: "Drums" },
  { href: "/contact", label: "Contact" },
]

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md">
      <nav className="page flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="text-lg font-bold tracking-tight">Goofy</span>
          <span className="label hidden sm:inline group-hover:text-paper">/ {profile.name}</span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/")
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    active ? "bg-paper text-ink" : "text-dim hover:text-paper"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          className="label md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="page flex flex-col pb-4 md:hidden">
          {links.map((link) => (
            <li key={link.href} className="rule">
              <Link href={link.href} className="block py-4 text-2xl font-semibold">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
