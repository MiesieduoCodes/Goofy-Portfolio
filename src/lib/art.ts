// Drawn motifs for apps and games, as plain SVG strings so they work both on the page
// and as textures in the 3D scene. Bone white on black; brown marks the one detail that matters.

const C = "#F2EEE8"
const A = "#A47148"

function body(slug: string): string {
  switch (slug) {
    case "lyrelo": {
      const bars = [28, 52, 90, 64, 118, 80, 140, 96, 70, 124, 58, 100, 44, 76, 30]
      return (
        bars
          .map((h, i) => `<rect x="${74 + i * 17}" y="${170 - h}" width="9" height="${h}" rx="4.5" fill="${i === 6 ? A : C}" opacity="${i === 6 ? 1 : 0.7}"/>`)
          .join("") +
        `<rect x="74" y="196" width="160" height="6" rx="3" fill="${C}"/><rect x="74" y="214" width="110" height="6" rx="3" fill="${C}" opacity="0.3"/>`
      )
    }
    case "mies": {
      let out = ""
      for (let r = 0; r < 3; r++)
        for (let col = 0; col < 5; col++) {
          const lit = r === 1 && col === 2
          out += `<rect x="${92 + col * 46}" y="${70 + r * 52}" width="34" height="34" rx="10" fill="${lit ? A : C}" opacity="${lit ? 1 : 0.16}"/>`
        }
      return out + `<rect x="92" y="232" width="218" height="10" rx="5" fill="${C}" opacity="0.35"/>`
    }
    case "orblume":
      return (
        `<ellipse cx="200" cy="150" rx="150" ry="44" fill="none" stroke="${C}" stroke-opacity="0.3" stroke-width="2"/>` +
        `<circle cx="200" cy="150" r="70" fill="${C}" opacity="0.92"/>` +
        [[70, 140], [330, 162], [262, 186], [128, 116]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${i === 0 ? A : C}"/>`).join("")
      )
    case "kawaii-survivor": {
      let out = ""
      for (let ring = 1; ring <= 4; ring++) {
        const n = ring * 9
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + ring
          out += `<circle cx="${(200 + Math.cos(a) * ring * 30).toFixed(1)}" cy="${(150 + Math.sin(a) * ring * 26).toFixed(1)}" r="${6 - ring}" fill="${C}" opacity="${(1 - ring * 0.2).toFixed(2)}"/>`
        }
      }
      return out + `<circle cx="200" cy="150" r="14" fill="${A}"/>`
    }
    case "mies-hub":
      return (
        `<g stroke="${C}" stroke-width="2" stroke-dasharray="6 8" opacity="0.6"><line x1="110" y1="110" x2="290" y2="110"/><line x1="110" y1="110" x2="200" y2="210"/><line x1="290" y1="110" x2="200" y2="210"/></g>` +
        `<rect x="66" y="80" width="88" height="58" rx="8" fill="${C}"/><rect x="246" y="80" width="88" height="58" rx="8" fill="${C}"/>` +
        `<rect x="182" y="180" width="36" height="62" rx="9" fill="${A}"/>`
      )
    case "budge":
      return (
        `<path d="M162 140 v-30 a38 38 0 0 1 76 0 v30" fill="none" stroke="${C}" stroke-width="14" stroke-linecap="round"/>` +
        `<rect x="140" y="136" width="120" height="96" rx="18" fill="${C}"/>` +
        `<rect x="172" y="178" width="56" height="10" rx="5" fill="${A}"/><rect x="164" y="170" width="10" height="26" rx="3" fill="${A}"/><rect x="226" y="170" width="10" height="26" rx="3" fill="${A}"/>`
      )
    default:
      return `<text x="200" y="170" text-anchor="middle" font-size="64" font-weight="700" fill="${C}">${slug.slice(0, 2).toUpperCase()}</text>`
  }
}

export function artSvg(slug: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="800" height="600">${body(slug)}</svg>`
}

export function artDataUrl(slug: string): string {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(artSvg(slug))
}
