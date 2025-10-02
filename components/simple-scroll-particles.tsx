"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, useEffect, useState, useMemo } from "react"
import { Color, AdditiveBlending, type Points } from "three"

function ScrollParticles() {
  const particlesRef = useRef<Points>(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const particleData = useMemo(() => {
    const count = 600 // Reduced for performance
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8

      // Clean color palette
      const color = new Color()
      color.setHSL(0.6 + Math.random() * 0.15, 0.7, 0.5)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = Math.random() * 0.3 + 0.1
    }

    return { positions, colors, sizes, count }
  }, [])

  useFrame((state) => {
    if (!particlesRef.current) return

    const time = state.clock.getElapsedTime()
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array
    const sizes = particlesRef.current.geometry.attributes.size.array as Float32Array

    const scrollInfluence = scrollY * 0.001

    for (let i = 0; i < particleData.count; i++) {
      const i3 = i * 3

      // Scroll-based movement
      positions[i3 + 1] += scrollInfluence * 0.5

      // Gentle wave motion
      positions[i3] += Math.sin(time * 0.3 + i * 0.1) * 0.005
      positions[i3 + 2] += Math.cos(time * 0.2 + i * 0.1) * 0.005

      // Size pulsing
      sizes[i] = particleData.sizes[i] * (1 + Math.sin(time + i * 0.2) * 0.1)

      // Boundary wrapping
      if (positions[i3 + 1] > 8) positions[i3 + 1] = -8
      if (positions[i3 + 1] < -8) positions[i3 + 1] = 8
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true
    particlesRef.current.geometry.attributes.size.needsUpdate = true
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleData.count}
          array={particleData.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleData.count}
          array={particleData.colors}
          itemSize={3}
        />
        <bufferAttribute attach="attributes-size" count={particleData.count} array={particleData.sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.6} sizeAttenuation blending={AdditiveBlending} />
    </points>
  )
}

export default function SimpleScrollParticles() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
        dpr={1} // Fixed DPR for consistency
      >
        <ScrollParticles />
      </Canvas>
    </div>
  )
}
