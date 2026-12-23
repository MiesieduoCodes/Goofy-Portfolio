"use client"

import { useEffect, useRef } from "react"
import { useLang } from "@/lib/i18n"

export default function ExploreWorld() {
  const { t } = useLang()
  const mountRef = useRef<HTMLDivElement>(null)
  const keysRef = useRef<Record<string, boolean>>({})
  const walkRef = useRef<{ x: number; z: number } | null>(null)

  useEffect(() => {
    if (!mountRef.current) return
    const container = mountRef.current
    let animFrameId: number

    const onKeyDown = (e: KeyboardEvent) => {
      // Only steer while the game is hovered or focused, so the arrow keys still scroll the page
      if (!container.matches(":hover, :focus")) return
      keysRef.current[e.key] = true
      if (["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)) e.preventDefault()
    }
    const onKeyUp = (e: KeyboardEvent) => { keysRef.current[e.key] = false }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("keyup", onKeyUp)

    // Press and hold to walk towards the finger or mouse
    const steer = (e: PointerEvent) => {
      if (e.type !== "pointerdown" && !walkRef.current) return
      const r = container.getBoundingClientRect()
      const x = e.clientX - r.left - r.width / 2
      const z = e.clientY - r.top - r.height * 0.55
      const len = Math.hypot(x, z)
      walkRef.current = len < 12 ? { x: 0, z: 0 } : { x: x / len, z: z / len }
    }
    const stop = () => { walkRef.current = null }
    container.addEventListener("pointerdown", steer)
    container.addEventListener("pointermove", steer)
    window.addEventListener("pointerup", stop)
    window.addEventListener("pointercancel", stop)

    const init = async () => {
      try {
        if (container.clientWidth === 0 || container.clientHeight === 0) {
          requestAnimationFrame(() => init())
          return
        }
        
        const THREE = await import("three")

        const W = container.clientWidth || 800
        const H = container.clientHeight || 450

      const renderer = new THREE.WebGLRenderer({ antialias: true })
      renderer.setSize(W, H)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.shadowMap.enabled = true
      container.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      scene.background = new THREE.Color(0x3a2417)
      scene.fog = new THREE.FogExp2(0x3a2417, 0.032)

      const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 200)
      camera.position.set(0, 8, 9)
      camera.lookAt(0, 0, 0)

      scene.add(new THREE.AmbientLight(0xc9a27e, 2.2))

      const torchLight = new THREE.PointLight(0xffaa55, 60, 24, 2)
      torchLight.castShadow = true
      scene.add(torchLight)

      const moonLight = new THREE.DirectionalLight(0xffd9b0, 2.4)
      moonLight.position.set(10, 20, 10)
      scene.add(moonLight)

      // Ground
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(200, 200),
        new THREE.MeshLambertMaterial({ color: 0x5a3a26 })
      )
      ground.rotation.x = -Math.PI / 2
      ground.receiveShadow = true
      scene.add(ground)
      scene.add(new THREE.GridHelper(200, 60, 0x6b4630, 0x644029))

      // Trees
      for (let i = 0; i < 420; i++) {
        const x = (Math.random() - 0.5) * 160
        const z = (Math.random() - 0.5) * 160
        if (Math.abs(x) < 5 && Math.abs(z) < 5) continue
        const h = 1.5 + Math.random() * 2
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.1, 0.15, h, 6),
          new THREE.MeshLambertMaterial({ color: 0x2a170c })
        )
        trunk.position.set(x, h / 2, z)
        scene.add(trunk)
        const top = new THREE.Mesh(
          new THREE.ConeGeometry(0.8, 2, 7),
          new THREE.MeshLambertMaterial({ color: 0x4d5a34 })
        )
        top.position.set(x, h + 0.8, z)
        scene.add(top)
      }

      // Rocks
      for (let i = 0; i < 160; i++) {
        const x = (Math.random() - 0.5) * 160
        const z = (Math.random() - 0.5) * 160
        if (Math.abs(x) < 4 && Math.abs(z) < 4) continue
        const s = 0.2 + Math.random() * 0.5
        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(s, 0),
          new THREE.MeshLambertMaterial({ color: 0x3a2417 })
        )
        rock.position.set(x, s * 0.5, z)
        rock.rotation.set(Math.random(), Math.random(), Math.random())
        scene.add(rock)
      }

      // Player
      const playerGroup = new THREE.Group()
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.3, 0.9, 8),
        new THREE.MeshLambertMaterial({ color: 0xf4efe8 })
      )
      body.position.y = 0.7
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 8, 8),
        new THREE.MeshLambertMaterial({ color: 0xc8a06a })
      )
      head.position.y = 1.45
      playerGroup.add(body, head)
      scene.add(playerGroup)

      const pos = { x: 0, z: 0 }
      const speed = 0.1
      let t = 0

      const onResize = () => {
        const w = container.clientWidth
        const h = container.clientHeight
        renderer.setSize(w, h)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
      }
      window.addEventListener("resize", onResize)

      const animate = () => {
        animFrameId = requestAnimationFrame(animate)
        t += 0.016
        const k = keysRef.current

        if (k["w"] || k["W"] || k["ArrowUp"])    pos.z -= speed
        if (k["s"] || k["S"] || k["ArrowDown"])  pos.z += speed
        if (k["a"] || k["A"] || k["ArrowLeft"])  pos.x -= speed
        if (k["d"] || k["D"] || k["ArrowRight"]) pos.x += speed

        if (walkRef.current) {
          pos.x += walkRef.current.x * speed
          pos.z += walkRef.current.z * speed
        }

        pos.x = Math.max(-95, Math.min(95, pos.x))
        pos.z = Math.max(-95, Math.min(95, pos.z))

        playerGroup.position.set(pos.x, 0, pos.z)
        camera.position.set(pos.x, 8, pos.z + 9)
        camera.lookAt(pos.x, 0, pos.z)

        torchLight.position.set(pos.x, 2, pos.z)
        torchLight.intensity = 55 + Math.sin(t * 7) * 6

        renderer.render(scene, camera)
      }
      animate()

      ;(container as any).__threeCleanup = () => {
        cancelAnimationFrame(animFrameId)
        window.removeEventListener("resize", onResize)
        renderer.dispose()
        if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement)
      }
      } catch (error) {
        console.error("Error initializing THREE.js:", error)
      }
    }

    init()

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("keyup", onKeyUp)
      container.removeEventListener("pointerdown", steer)
      container.removeEventListener("pointermove", steer)
      window.removeEventListener("pointerup", stop)
      window.removeEventListener("pointercancel", stop)
      ;(container as any).__threeCleanup?.()
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div 
        ref={mountRef} 
        tabIndex={0}
        role="application"
        aria-label={t("Walk around the forest")}
        className="w-full h-[450px] overflow-hidden cursor-crosshair touch-pan-y select-none"
      />
      <p className="text-base text-white/70">{t("Press and hold to walk, or use the arrow keys")}</p>
    </div>
  )
}