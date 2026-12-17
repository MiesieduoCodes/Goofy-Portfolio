"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion"
import { AppWindow, Drum, Images, List, Mail, Orbit } from "lucide-react"
import { profile } from "@/content/site"

const apps = [
  { href: "/", label: "Index", Icon: Orbit },
  { href: "/work", label: "Work", Icon: List },
  { href: "/photography", label: "Canvas", Icon: Images },
  { href: "/about", label: "About", Icon: AppWindow },
  { href: "/drums", label: "Drums", Icon: Drum },
  { href: "/contact", label: "Contact", Icon: Mail },
]

function AlmatyClock() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Almaty" })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time ?? "--:--"}</span>
}

/** The four corners: name, status, place and time. No navbar — the dock does the navigating. */
export function Corners() {
  return (
    <>
      <Link href="/" className="fixed left-5 top-5 z-50 mix-blend-difference md:left-8 md:top-6" aria-label="Home">
        <span className="text-[15px] font-semibold tracking-tight text-paper">Goofy</span>
        <span className="ital ml-1.5 text-[17px] text-paper/70">©{new Date().getFullYear()}</span>
      </Link>
      <div className="label fixed right-5 top-5 z-50 hidden text-right mix-blend-difference sm:block md:right-8 md:top-6">
        <p className="flex items-center justify-end gap-2 text-paper">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" aria-hidden />
          {profile.status}
        </p>
        <p className="mt-1">Almaty <AlmatyClock /></p>
      </div>
    </>
  )
}

function DockItem({ mouseX, href, label, Icon, active }: { mouseX: MotionValue<number>; href: string; label: string; Icon: typeof Orbit; active: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect()
    return r ? x - (r.left + r.width / 2) : Infinity
  })
  const size = useSpring(useTransform(distance, [-120, 0, 120], [44, 64, 44]), { stiffness: 320, damping: 22, mass: 0.3 })
  return (
    <motion.div style={{ width: size, height: size }} className="relative flex items-end">
      <Link
        ref={ref}
        href={href}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className={`group relative flex h-full w-full items-center justify-center rounded-[14px] border transition-colors ${
          active ? "border-paper/40 bg-paper text-ink" : "border-line bg-panel text-paper hover:bg-[#1d1b19]"
        }`}
      >
        <Icon className="h-[42%] w-[42%]" strokeWidth={1.6} />
        <span className="label pointer-events-none absolute -top-8 whitespace-nowrap rounded-md bg-paper px-2 py-1 text-ink opacity-0 transition-opacity group-hover:opacity-100">
          {label}
        </span>
      </Link>
      {active && <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal" aria-hidden />}
    </motion.div>
  )
}

/** macOS-style dock, monochrome. Icons swell towards the cursor. */
export function Dock() {
  const pathname = usePathname()
  const mouseX = useMotionValue(Infinity)
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="glass flex h-[68px] items-end gap-2 rounded-[22px] px-3 pb-3 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
      >
        {apps.map((a) => (
          <DockItem key={a.href} mouseX={mouseX} {...a} active={a.href === "/" ? pathname === "/" : pathname.startsWith(a.href)} />
        ))}
      </div>
    </nav>
  )
}
