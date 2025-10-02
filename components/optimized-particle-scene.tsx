"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, useMemo, useState, useCallback } from "react"
import { Color, AdditiveBlending, type Points } from "three"
import type { ThreeEvent } from "@react-three/fiber"

// Main Interactive Particle Field
function MainParticleField() {
  const particlesRef = useRef<Points>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Optimized particle data
  const particleData = useMemo(() => {
    const count = 1200 // Optimized count for performance
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // Distributed in a sphere for natural look
      const radius = Math.random() * 6 + 2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)

      // Simple color palette inspired by the app colors
      const colorVariant = Math.floor(Math.random() * 3)
      const color = new Color()

      if (colorVariant === 0) {
        color.setHSL(0.6, 0.8, 0.6) // Blue
      } else if (colorVariant === 1) {
        color.setHSL(0.08, 0.9, 0.6) // Orange
      } else {
        color.setHSL(0.65, 0.7, 0.7) // Light blue
      }

      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = Math.random() * 0.4 + 0.2
    }

    return { positions, colors, sizes, count }
  }, [])

  const handlePointerMove = useCallback((event: ThreeEvent<PointerEvent>) => {
    setMousePos({
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: -(event.clientY / window.innerHeight) * 2 + 1,
    })
  }, [])

  useFrame((state) => {
    if (!particlesRef.current) return

    const time = state.clock.getElapsedTime()
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array
    const sizes = particlesRef.current.geometry.attributes.size.array as Float32Array

    for (let i = 0; i < particleData.count; i++) {
      const i3 = i * 3

      // Gentle floating motion
      positions[i3] += Math.sin(time * 0.5 + i * 0.01) * 0.002
      positions[i3 + 1] += Math.cos(time * 0.3 + i * 0.01) * 0.002
      positions[i3 + 2] += Math.sin(time * 0.4 + i * 0.01) * 0.001

      // Mouse interaction - subtle attraction
      const dx = mousePos.x * 3 - positions[i3]
      const dy = mousePos.y * 3 - positions[i3 + 1]
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < 2) {
        positions[i3] += dx * 0.001
        positions[i3 + 1] += dy * 0.001
      }

      // Pulsing size effect
      sizes[i] = particleData.sizes[i] * (1 + Math.sin(time * 2 + i * 0.1) * 0.2)
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true
    particlesRef.current.geometry.attributes.size.needsUpdate = true

    // Subtle rotation
    particlesRef.current.rotation.y = time * 0.02
  })

  return (
    <points ref={particlesRef} onPointerMove={handlePointerMove}>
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
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} sizeAttenuation blending={AdditiveBlending} />
    </points>
  )
}

// Ambient Particle Background
function AmbientParticles() {
  const ambientRef = useRef<Points>(null)

  const ambientData = useMemo(() => {
    const count = 800
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15

      // App-themed background colors
      const color = new Color()
      color.setHSL(0.6 + Math.random() * 0.08, 0.5, 0.4) // Blue variations
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = Math.random() * 0.2 + 0.05
    }

    return { positions, colors, sizes, count }
  }, [])

  useFrame((state) => {
    if (!ambientRef.current) return

    const time = state.clock.getElapsedTime()
    const positions = ambientRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < ambientData.count; i++) {
      const i3 = i * 3

      // Very slow drift
      positions[i3] += Math.sin(time * 0.1 + i) * 0.001
      positions[i3 + 1] += Math.cos(time * 0.08 + i) * 0.001

      // Wrap around boundaries
      if (positions[i3] > 10) positions[i3] = -10
      if (positions[i3] < -10) positions[i3] = 10
      if (positions[i3 + 1] > 10) positions[i3 + 1] = -10
      if (positions[i3 + 1] < -10) positions[i3 + 1] = 10
    }

    ambientRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ambientRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={ambientData.count}
          array={ambientData.positions}
          itemSize={3}
        />
        <bufferAttribute attach="attributes-color" count={ambientData.count} array={ambientData.colors} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={ambientData.count} array={ambientData.sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial size={0.02} vertexColors transparent opacity={0.4} sizeAttenuation blending={AdditiveBlending} />
    </points>
  )
}

// Main Optimized Scene
export default function OptimizedParticleScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{
          antialias: false, // Disabled for performance
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: false,
        }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]} // Limited DPR for performance
      >
        {/* Minimal lighting */}
        <ambientLight intensity={0.2} />

        {/* Particle Systems */}
        <MainParticleField />
        <AmbientParticles />
      </Canvas>
    </div>
  )
}
