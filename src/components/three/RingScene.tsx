"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { MeshDistortMaterial } from "@react-three/drei"
import { useEffect, useMemo, useRef, useState } from "react"
import * as THREE from "three"
import type { Project } from "@/content/site"
import { cardTexture } from "./cardTexture"

export type RingControl = {
  /** where the ring wants to be (radians) */
  target: number
  /** where it is now */
  current: number
  hovered: number | null
}

const TAU = Math.PI * 2

function Card({
  texture, back, index, count, radius, control, onOpen,
}: { texture: THREE.Texture; back: THREE.Texture; index: number; count: number; radius: number; control: RingControl; onOpen: (i: number) => void }) {
  const ref = useRef<THREE.Mesh>(null)
  const angle = (index / count) * TAU
  const lift = useRef(0)
  const mat = useRef<THREE.MeshBasicMaterial>(null)

  useFrame((_, dt) => {
    if (!ref.current || !mat.current) return
    // how much this card faces the camera: 1 at the front, -1 at the back
    const facing = Math.cos(angle + control.current)
    const hover = control.hovered === index ? 1 : 0
    lift.current = THREE.MathUtils.damp(lift.current, hover, 8, dt)
    ref.current.scale.setScalar(1 + lift.current * 0.08)
    ref.current.position.y = lift.current * 0.15
    // cards dim and grey as they turn away
    const shade = THREE.MathUtils.mapLinear(facing, -1, 1, 0.12, 1)
    mat.current.color.setScalar(shade)
  })

  return (
    <group rotation={[0, angle, 0]}>
      <mesh
        ref={ref}
        position={[0, 0, radius]}
        onPointerOver={(e) => {
          e.stopPropagation()
          control.hovered = index
          document.body.style.cursor = "pointer"
        }}
        onPointerOut={() => {
          if (control.hovered === index) control.hovered = null
          document.body.style.cursor = ""
        }}
        onClick={(e) => {
          e.stopPropagation()
          onOpen(index)
        }}
      >
        <planeGeometry args={[1.36, 1.83]} />
        <meshBasicMaterial ref={mat} map={texture} toneMapped={false} />
        {/* the card's back: plain, so nothing reads mirrored through the ring */}
        <mesh rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.36, 1.83]} />
          <meshBasicMaterial map={back} toneMapped={false} color="#9a948e" />
        </mesh>
      </mesh>
    </group>
  )
}

function Core() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.15
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
  })
  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.25, 48]} />
        <MeshDistortMaterial color="#d9d3cb" roughness={0.28} metalness={0.15} distort={0.38} speed={1.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2.15, 0, 0]}>
        <torusGeometry args={[2.05, 0.006, 8, 160]} />
        <meshBasicMaterial color="#A47148" />
      </mesh>
    </group>
  )
}

function Dust({ count = 420 }: { count?: number }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const p = new Float32Array(count * 3)
    let s = 7
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < count; i++) {
      const r = 3 + rnd() * 9
      const a = rnd() * TAU
      p[i * 3] = Math.cos(a) * r
      p[i * 3 + 1] = (rnd() - 0.5) * 7
      p[i * 3 + 2] = Math.sin(a) * r
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3))
    return g
  }, [count])
  const ref = useRef<THREE.Points>(null)
  useFrame((_, dt) => ref.current && (ref.current.rotation.y += dt * 0.02))
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.022} color="#F2EEE8" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function Rig({ control, children }: { control: RingControl; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  const { pointer, size } = useThree()
  const narrow = size.width < 768
  useFrame((state, dt) => {
    // slow drift when nobody's touching it
    if (control.hovered === null) control.target -= dt * 0.06
    control.current = THREE.MathUtils.damp(control.current, control.target, 3.2, dt)
    if (group.current) group.current.rotation.y = control.current
    // camera leans gently toward the pointer
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, pointer.x * 0.6, 2, dt)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, (narrow ? 3 : 2.4) + pointer.y * 0.4, 2, dt)
    state.camera.lookAt(0, narrow ? 0.9 : -0.35, 0)
  })
  return (
    <group ref={group} rotation={[0, 0, 0]}>
      {children}
    </group>
  )
}

function backTexture() {
  const c = document.createElement("canvas")
  c.width = 320
  c.height = 430
  const ctx = c.getContext("2d")!
  ctx.fillStyle = "#121110"
  ctx.fillRect(0, 0, 320, 430)
  ctx.strokeStyle = "rgba(242,238,232,0.12)"
  ctx.strokeRect(14, 14, 292, 402)
  ctx.fillStyle = "#A47148"
  ctx.fillRect(140, 211, 40, 3)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export default function RingScene({
  projects, control, onOpen, onReady,
}: { projects: Project[]; control: RingControl; onOpen: (i: number) => void; onReady: () => void }) {
  const [textures, setTextures] = useState<THREE.Texture[] | null>(null)
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    let alive = true
    const update = () => setNarrow(window.innerWidth < 768)
    update()
    window.addEventListener("resize", update)
    Promise.all(projects.map((p, i) => cardTexture(p, i))).then((t) => {
      if (alive) {
        setTextures(t)
        onReady()
      }
    })
    return () => {
      alive = false
      window.removeEventListener("resize", update)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects])

  const radius = narrow ? 2.9 : 4.7
  const back = useMemo(backTexture, [])

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.4, narrow ? 13.5 : 11.5], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      onPointerMissed={() => (control.hovered = null)}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#fffaf2" />
      <pointLight position={[-5, -2, -3]} intensity={60} color="#A47148" />
      <pointLight position={[0, -4, 4]} intensity={8} color="#ffffff" />
      <Core />
      <Dust />
      <Rig control={control}>
        {textures?.map((t, i) => (
          <Card key={projects[i].slug} texture={t} back={back} index={i} count={projects.length} radius={radius} control={control} onOpen={onOpen} />
        ))}
      </Rig>
    </Canvas>
  )
}
