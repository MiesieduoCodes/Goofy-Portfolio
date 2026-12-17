// Everything the site says lives here. Edit this file, push, and Vercel redeploys.

export const profile = {
  name: "Miesieduo Veria",
  fullName: "Weinimiesieduo Jethro Veria",
  handle: "Goofy",
  location: "Almaty, Kazakhstan",
  roles: ["Developer", "Drummer"],
  intro:
    "I build apps, games and websites — mostly the ones I wish existed. Currently studying aviation in Almaty.",
  status: "Studying aviation",
  email: "miesieduoveria@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/MiesieduoCodes" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/goofydidthis" },
    { label: "Instagram", href: "https://www.instagram.com/goofy_did_this/" },
    { label: "X", href: "https://x.com/MiesieduoVeria" },
  ],
}

export const about = {
  lead:
    "I'm Goofy — a developer from the build-it-yourself school. Since my Computer Science diploma in 2022 I've shipped websites for clients, games with Kanqi Studios, and a whole suite of Android apps that now run my own phone.",
  paragraphs: [
    "In 2026 I started studying aviation. Code isn't going anywhere — it just moves to evenings and weekends for a while. Before I switched, I wanted one big thing that was mine, so I built Mies: my own launcher, notes, clock, gallery, chat, files and more, plus Lyrelo, a music app that teaches languages.",
    "Off the screen I teach English to young kids in Almaty, play the drums, and walk around with a camera.",
  ],
}

export type ProjectKind = "app" | "game" | "web"

export type Project = {
  slug: string
  title: string
  kind: ProjectKind
  year?: string
  tagline: string
  summary: string
  highlights?: string[]
  stack: string[]
  link?: { label: string; href: string }
  note?: string
  /** Accent for the card's artwork; one per project so the grid reads as a set. */
  tone: string
  image?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: "lyrelo",
    title: "Lyrelo",
    kind: "app",
    year: "2026",
    tagline: "A music app that teaches you languages.",
    summary:
      "My music player for Android and Windows. Synced lyrics translate line by line, and a Learn mode slows a song down, shifts its pitch and loops the line you're stuck on. Daily streaks keep you practising, an offline AI voice DJs between songs, and Connect lets the phone and the PC see and hand over what's playing — like Spotify Connect, encrypted end to end.",
    highlights: ["Learn mode: speed, pitch, loop a line", "Phone ↔ PC Connect", "Offline neural-voice DJ", "Streaks across devices"],
    stack: ["Kotlin", "Compose Multiplatform", "Media3", "ONNX", "Supabase Realtime"],
    link: { label: "Source on GitHub", href: "https://github.com/MiesieduoCodes/Lyrelo" },
    note: "Built on the open-source BitChord player (GPL-3.0).",
    tone: "#A78BFA",
    featured: true,
  },
  {
    slug: "mies",
    title: "Mies",
    kind: "app",
    year: "2026",
    tagline: "I replaced every app on my phone with my own.",
    summary:
      "A suite of Android apps that share one look: a launcher with voice commands, Notes, Clock (with Lyrelo as the alarm), Calculator, Calendar, Contacts, Phone, Messages with MMS, Recorder, a Scanner that reads Russian and Kazakh, an Authenticator, Gallery, Files with USB drive support, Mies Chat (a slimmed-down Telegram fork) and Veria, an on-device assistant that can drive the phone.",
    highlights: ["15 apps, one design system", "Launcher with voice commands", "OCR in Russian & Kazakh", "Veria assistant"],
    stack: ["Kotlin", "Jetpack Compose", "Android"],
    note: "Personal project — runs on my own phone.",
    tone: "#F2C14E",
    featured: true,
  },
  {
    slug: "orblume",
    title: "Orblume",
    kind: "game",
    year: "2026",
    tagline: "A tiny-planet action game, built for Kanqi Studios.",
    summary:
      "A 3D game on round little worlds: you play a gecko collecting Dew Pearls while Thornlings shoot back. 1v1 duels, co-op and story mode, online play in the browser, five biomes and online leaderboards. I built the Unity version end to end — gameplay, menus, multiplayer and the backend hookup.",
    highlights: ["1v1 duels & co-op online", "Five biomes", "Online leaderboards"],
    stack: ["Unity 6", "C#", "URP", "Unity Relay", "AccelByte"],
    link: { label: "Play on itch.io", href: "https://kanqistudio.itch.io/orblume" },
    tone: "#7ED957",
    featured: true,
  },
  {
    slug: "kawaii-survivor",
    title: "Kawaii Survivor",
    kind: "game",
    year: "2026",
    tagline: "A cute-but-brutal roguelike for Android.",
    summary:
      "A 2D survivors-style roguelike: waves of enemies, upgrades between rounds, touch joystick and HUD built for phones. Published under Kanqi Studios.",
    stack: ["Unity", "C#", "Android"],
    tone: "#FF5DA8",
    featured: true,
  },
  {
    slug: "mies-hub",
    title: "Mies Hub",
    kind: "app",
    year: "2026",
    tagline: "My laptops and phone, as one machine.",
    summary:
      "A desktop and phone app for my home network: see every device's storage, browse and send files between any two of them, find and clear duplicates, and get phone notifications on the PCs. Pairing by code, no cloud in between.",
    highlights: ["Browse any device's files", "Duplicate finder", "Phone notifications on PC"],
    stack: ["Tauri", "Rust", "React", "Expo", "Kotlin"],
    link: { label: "Source on GitHub", href: "https://github.com/MiesieduoCodes/mies-hub" },
    tone: "#4FC3FF",
  },
  {
    slug: "budge",
    title: "Budge",
    kind: "app",
    year: "2026",
    tagline: "Your apps stay locked until you work out.",
    summary:
      "Pick the apps that eat your time; Budge blocks them until the camera sees you finish a workout. Built for my own phone, to keep myself honest.",
    stack: ["React Native", "Expo", "Kotlin"],
    note: "Personal project.",
    tone: "#FF8A3D",
  },
  {
    slug: "azaiki",
    title: "Azaiki Art Gallery",
    kind: "web",
    tagline: "An online gallery with a shop.",
    summary: "Gallery site with e-commerce, payments and a custom CMS for the collection.",
    stack: ["Next.js", "Tailwind", "Flutterwave"],
    link: { label: "Visit site", href: "https://azaikiartgallery.org.ng" },
    image: "/images/azaikiartgallery.org.ng_.png",
    tone: "#E8D5B5",
  },
  {
    slug: "empower-her",
    title: "Empower Her",
    kind: "web",
    tagline: "A social-impact platform.",
    summary: "Programme site with an analytics and management dashboard.",
    stack: ["Next.js", "TypeScript", "Firebase"],
    link: { label: "Visit site", href: "https://dfcinspire.vercel.app" },
    image: "/images/dfcinspire.vercel.app_.png",
    tone: "#E8D5B5",
  },
  {
    slug: "evelyn-foundation",
    title: "Evelyn Foundation",
    kind: "web",
    tagline: "A non-profit, online.",
    summary: "Foundation site with donations and event management.",
    stack: ["Next.js", "MongoDB", "Maps"],
    link: { label: "Visit site", href: "https://evelynoweibofoundation.org/" },
    image: "/images/evelynoweibofoundation.org_.png",
    tone: "#E8D5B5",
  },
  {
    slug: "global-sports",
    title: "Global Sports FC",
    kind: "web",
    tagline: "A football club's home on the web.",
    summary: "Club site with player profiles and match schedules.",
    stack: ["Next.js", "TypeScript"],
    link: { label: "Visit site", href: "https://globalsportsfc.com/" },
    image: "/images/globalsports.vercel.app_.png",
    tone: "#E8D5B5",
  },
  {
    slug: "faven",
    title: "Faven LP",
    kind: "web",
    tagline: "A professional-services site.",
    summary: "Services site with a client portal and bookings.",
    stack: ["Next.js", "Auth", "Database"],
    link: { label: "Visit site", href: "https://www.favenlp.com/" },
    image: "/images/www.favenlp.com_.png",
    tone: "#E8D5B5",
  },
  {
    slug: "anim8",
    title: "Anim8",
    kind: "web",
    tagline: "Team tasks, live.",
    summary: "Collaborative task manager with real-time updates.",
    stack: ["Next.js", "Firebase", "Tailwind"],
    link: { label: "Visit site", href: "https://anim8-two.vercel.app" },
    image: "/images/anim8-two.vercel.app_.png",
    tone: "#E8D5B5",
  },
]

export const kindLabel: Record<ProjectKind, string> = {
  app: "Apps",
  game: "Games",
  web: "Websites",
}

/** The logbook: newest first. */
export const logbook = [
  { when: "2026", title: "Aviation university", detail: "Studying aviation. Code moves to evenings and weekends." },
  { when: "2026", title: "Mies & Lyrelo", detail: "Fifteen Android apps and a music app for phone and PC — my own phone, built by me." },
  { when: "2026", title: "TESOL certificate", detail: "Certified to teach English as a foreign language." },
  { when: "2023 —", title: "Teaching English in Almaty", detail: "Three years in six kindergartens, now a kids' speaking club." },
  { when: "2023 —", title: "Games with Kanqi Studios", detail: "Started making games; now building Orblume and Kawaii Survivor." },
  { when: "2022 —", title: "Freelance web development", detail: "Sites for galleries, foundations, clubs and businesses." },
  { when: "2022", title: "Computer Science diploma", detail: "Government Science and Technical College." },
]

export const tools = {
  Apps: ["Kotlin", "Jetpack Compose", "React Native", "Expo", "Tauri", "Rust"],
  Web: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase", "Firebase"],
  Games: ["Unity", "C#", "Unreal Engine"],
}

export const photos: { src: string; w: number; h: number }[] = [
  { src: "/images/IMG_20240128_165727_416.jpg", w: 1872, h: 4160 },
  { src: "/images/IMG_20240211_182833_410.jpg", w: 1872, h: 4160 },
  { src: "/images/IMG_20240216_181228_709.jpg", w: 1872, h: 4160 },
  { src: "/images/IMG_20240227_100109_24.jpg", w: 751, h: 1669 },
  { src: "/images/IMG_20240322_160418_515.jpg", w: 1872, h: 4160 },
  { src: "/images/IMG_20241031_114853_846.jpg", w: 751, h: 1669 },
  { src: "/images/IMG_20241211_170728_155.jpg", w: 780, h: 1040 },
  { src: "/images/IMG_20250306_123531_611.jpg", w: 3120, h: 4160 },
  { src: "/images/IMG-20250310-WA0063.jpg", w: 1920, h: 2560 },
  { src: "/images/IMG-20250325-WA0019(1).jpg", w: 2316, h: 3088 },
  { src: "/images/IMG-20250325-WA0026.jpg", w: 2316, h: 3088 },
]

export const drums = {
  lead: "Before code, there was rhythm.",
  paragraphs: [
    "I'm a drummer. Keeping time is the oldest skill I have, and it shows up everywhere else — in how I pace a game, cut a promo video, or decide when an animation should land.",
    "Below is a little step sequencer. Click the grid, press play.",
  ],
}
