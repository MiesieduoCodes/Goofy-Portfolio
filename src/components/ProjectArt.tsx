import Image from "next/image"
import type { Project } from "@/content/site"

/**
 * Each app and game gets a drawn motif in its own colour; client websites show their
 * real screenshot. Drawn art keeps the grid consistent and needs no screenshots of
 * personal phones.
 */
export function ProjectArt({ project, className = "" }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <div className={`relative overflow-hidden bg-panel ${className}`}>
        <Image
          src={project.image}
          alt={`${project.title} website`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    )
  }
  const c = project.tone
  return (
    <div className={`relative overflow-hidden ${className}`} style={{
        backgroundColor: `${c}14`,
        backgroundImage: `radial-gradient(${c}2e 1px, transparent 1.2px)`,
        backgroundSize: "16px 16px",
      }}>
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" role="img" aria-label={`${project.title} artwork`}>
        <g className="transition-transform duration-700 group-hover:scale-[1.04]" style={{ transformOrigin: "200px 150px" }}>
          {motif(project.slug, c)}
        </g>
      </svg>
    </div>
  )
}

function motif(slug: string, c: string) {
  switch (slug) {
    case "lyrelo": {
      // Lyrelo's mark is a row of bars; here they rise into a waveform over a lyric line.
      const bars = [28, 52, 90, 64, 118, 80, 140, 96, 70, 124, 58, 100, 44, 76, 30]
      return (
        <>
          {bars.map((h, i) => (
            <rect key={i} x={74 + i * 17} y={170 - h} width="9" height={h} rx="4.5" fill={c} opacity={i === 6 ? 1 : 0.55} />
          ))}
          <rect x="74" y="196" width="160" height="6" rx="3" fill={c} />
          <rect x="74" y="214" width="110" height="6" rx="3" fill={c} opacity="0.35" />
        </>
      )
    }
    case "mies": {
      // A home screen of the suite's apps, one lit.
      const cells = []
      for (let r = 0; r < 3; r++)
        for (let col = 0; col < 5; col++)
          cells.push(
            <rect key={`${r}-${col}`} x={92 + col * 46} y={70 + r * 52} width="34" height="34" rx="10" fill={c} opacity={r === 1 && col === 2 ? 1 : 0.22} />,
          )
      return (
        <>
          {cells}
          <rect x="92" y="232" width="218" height="10" rx="5" fill={c} opacity="0.4" />
        </>
      )
    }
    case "orblume":
      return (
        <>
          <ellipse cx="200" cy="150" rx="150" ry="44" fill="none" stroke={c} strokeOpacity="0.35" strokeWidth="2" />
          <circle cx="200" cy="150" r="70" fill={c} opacity="0.85" />
          <ellipse cx="200" cy="150" rx="150" ry="44" fill="none" stroke={c} strokeWidth="2" strokeDasharray="0 0 236 600" />
          {[
            [70, 140],
            [330, 162],
            [262, 186],
            [128, 116],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="7" fill="#EDE6D6" />
          ))}
        </>
      )
    case "kawaii-survivor": {
      // The hero in the middle, the swarm closing in.
      const dots = []
      for (let ring = 1; ring <= 4; ring++) {
        const n = ring * 9
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + ring
          dots.push(
            <circle key={`${ring}-${i}`} cx={200 + Math.cos(a) * ring * 30} cy={150 + Math.sin(a) * ring * 26} r={6 - ring} fill={c} opacity={1 - ring * 0.18} />,
          )
        }
      }
      return (
        <>
          {dots}
          <circle cx="200" cy="150" r="14" fill="#EDE6D6" />
        </>
      )
    }
    case "mies-hub":
      return (
        <>
          <line x1="110" y1="110" x2="290" y2="110" stroke={c} strokeWidth="2" strokeDasharray="6 8" />
          <line x1="110" y1="110" x2="200" y2="210" stroke={c} strokeWidth="2" strokeDasharray="6 8" />
          <line x1="290" y1="110" x2="200" y2="210" stroke={c} strokeWidth="2" strokeDasharray="6 8" />
          <rect x="66" y="80" width="88" height="58" rx="8" fill={c} />
          <rect x="246" y="80" width="88" height="58" rx="8" fill={c} />
          <rect x="182" y="180" width="36" height="62" rx="9" fill="#EDE6D6" />
        </>
      )
    case "budge":
      return (
        <>
          <path d="M162 140 v-30 a38 38 0 0 1 76 0 v30" fill="none" stroke={c} strokeWidth="14" strokeLinecap="round" />
          <rect x="140" y="136" width="120" height="96" rx="18" fill={c} />
          <rect x="172" y="178" width="56" height="10" rx="5" fill="#0E0D0B" />
          <rect x="164" y="170" width="10" height="26" rx="3" fill="#0E0D0B" />
          <rect x="226" y="170" width="10" height="26" rx="3" fill="#0E0D0B" />
        </>
      )
    default:
      return <text x="200" y="170" textAnchor="middle" fontSize="64" fontWeight="700" fill={c}>{slug.slice(0, 2).toUpperCase()}</text>
  }
}
