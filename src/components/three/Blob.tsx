"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { MeshDistortMaterial } from "@react-three/drei"
import { useRef } from "react"
import type * as THREE from "three"

function Shape() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.12
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.3
    ref.current.position.x = state.pointer.x * 0.4
    ref.current.position.y = state.pointer.y * 0.25
  })
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1.25, 0.42, 260, 48]} />
      <MeshDistortMaterial color="#cfc8bf" roughness={0.3} metalness={0.2} distort={0.22} speed={1.2} />
    </mesh>
  )
}

/** A slow, pointer-aware 3D sculpture used as a desktop wallpaper. */
export default function Blob() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 5, 4]} intensity={2.4} color="#fffaf2" />
      <pointLight position={[-4, -3, -2]} intensity={50} color="#A47148" />
      <Shape />
    </Canvas>
  )
}
