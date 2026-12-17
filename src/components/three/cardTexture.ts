import * as THREE from "three"
import type { Project } from "@/content/site"
import { kindLabel } from "@/content/site"
import { artDataUrl } from "@/lib/art"

const W = 640
const H = 860

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = "async"
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

let fontsReady: Promise<unknown> | null = null
function fonts() {
  fontsReady ??= Promise.all([
    document.fonts.load('600 64px "Inter Tight Variable"'),
    document.fonts.load('italic 40px "Instrument Serif"'),
    document.fonts.load('400 20px "JetBrains Mono Variable"'),
  ]).catch(() => null)
  return fontsReady
}

/** Paints one project card (number, art or screenshot, title) onto a canvas for the 3D ring. */
export async function cardTexture(project: Project, index: number): Promise<THREE.CanvasTexture> {
  await fonts()
  const canvas = document.createElement("canvas")
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext("2d")!

  ctx.fillStyle = "#141312"
  ctx.fillRect(0, 0, W, H)

  // picture area
  const px = 28, py = 84, pw = W - 56, ph = 520
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(px, py, pw, ph, 14)
  ctx.clip()
  ctx.fillStyle = "#0E0D0C"
  ctx.fillRect(px, py, pw, ph)
  try {
    if (project.image) {
      const img = await loadImage(project.image)
      const scale = Math.max(pw / img.width, ph / img.height)
      ctx.filter = "grayscale(0.4) contrast(1.05)"
      ctx.drawImage(img, px + (pw - img.width * scale) / 2, py, img.width * scale, img.height * scale)
      ctx.filter = "none"
    } else {
      // dotted ground, then the motif
      ctx.fillStyle = "rgba(242,238,232,0.08)"
      for (let x = px + 8; x < px + pw; x += 18) for (let y = py + 8; y < py + ph; y += 18) ctx.fillRect(x, y, 2, 2)
      const art = await loadImage(artDataUrl(project.slug))
      const aw = pw, ah = (pw * 3) / 4
      ctx.drawImage(art, px, py + (ph - ah) / 2, aw, ah)
    }
  } catch {
    /* leave the plain panel if a picture fails */
  }
  ctx.restore()

  // top row
  ctx.fillStyle = "#8C8782"
  ctx.font = '400 20px "JetBrains Mono Variable", monospace'
  ctx.textBaseline = "middle"
  ctx.fillText(String(index + 1).padStart(2, "0"), 30, 44)
  const right = `${kindLabel[project.kind].replace(/s$/, "").toUpperCase()}${project.year ? " · " + project.year : ""}`
  ctx.textAlign = "right"
  ctx.fillText(right, W - 30, 44)
  ctx.textAlign = "left"

  // title + tagline
  ctx.fillStyle = "#F2EEE8"
  ctx.textBaseline = "alphabetic"
  let size = 68
  ctx.font = `600 ${size}px "Inter Tight Variable", sans-serif`
  while (ctx.measureText(project.title).width > W - 60 && size > 36) {
    size -= 4
    ctx.font = `600 ${size}px "Inter Tight Variable", sans-serif`
  }
  ctx.fillText(project.title, 28, 690)
  ctx.fillStyle = "#8C8782"
  ctx.font = 'italic 34px "Instrument Serif", serif'
  const tag = project.tagline.length > 38 ? project.tagline.slice(0, 36) + "…" : project.tagline
  ctx.fillText(tag, 30, 740)
  ctx.fillStyle = "#A47148"
  ctx.fillRect(30, 790, 40, 3)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}
