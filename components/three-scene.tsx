"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, Float, Text3D, MeshDistortMaterial } from "@react-three/drei"
import { useRef, useMemo } from "react"
import type * as THREE from "three"

// Floating 3D Objects Component
function FloatingObjects() {
  const meshRef = useRef<THREE.Mesh>(null)
  const sphereRef = useRef<THREE.Mesh>(null)
  const torusRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(time / 4) * 0.3
      meshRef.current.rotation.y = Math.sin(time / 2) * 0.2
      meshRef.current.position.y = Math.sin(time) * 0.5
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.x = time * 0.3
      sphereRef.current.rotation.z = time * 0.2
      sphereRef.current.position.x = Math.sin(time * 0.5) * 2
    }

    if (torusRef.current) {
      torusRef.current.rotation.x = time * 0.4
      torusRef.current.rotation.y = time * 0.3
      torusRef.current.position.z = Math.sin(time * 0.8) * 1
    }
  })

  return (
    <>
      {/* Main Floating Cube */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={meshRef} position={[-3, 0, 0]}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            attach="material"
            distort={0.3}
            speed={2}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Animated Sphere */}
      <Float speed={2} rotationIntensity={2} floatIntensity={1}>
        <mesh ref={sphereRef} position={[3, 1, -2]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <MeshDistortMaterial
            color="#06b6d4"
            attach="material"
            distort={0.4}
            speed={3}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      </Float>

      {/* Torus Ring */}
      <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh ref={torusRef} position={[0, -2, 1]}>
          <torusGeometry args={[1, 0.3, 16, 100]} />
          <MeshDistortMaterial
            color="#ec4899"
            attach="material"
            distort={0.2}
            speed={1.5}
            roughness={0.1}
            metalness={0.7}
          />
        </mesh>
      </Float>

      {/* Additional Geometric Shapes */}
      <Float speed={2.2} rotationIntensity={0.8} floatIntensity={2.5}>
        <mesh position={[-1, 2, -1]}>
          <octahedronGeometry args={[0.6]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>

      <Float speed={1.3} rotationIntensity={2.5} floatIntensity={1.8}>
        <mesh position={[2, -1, 2]}>
          <dodecahedronGeometry args={[0.5]} />
          <meshStandardMaterial color="#10b981" metalness={0.9} roughness={0.1} />
        </mesh>
      </Float>
    </>
  )
}

// Particle System Component
function ParticleField() {
  const points = useRef<THREE.Points>(null)

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(2000 * 3)

    for (let i = 0; i < 2000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }

    return positions
  }, [])

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.x = state.clock.getElapsedTime() * 0.05
      points.current.rotation.y = state.clock.getElapsedTime() * 0.03
    }
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#ffffff" transparent opacity={0.6} />
    </points>
  )
}

// 3D Text Component
function AnimatedText() {
  const textRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1
      textRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.2
    }
  })

  return (
    <Text3D
      ref={textRef}
      font="/fonts/Inter_Bold.json"
      size={0.8}
      height={0.1}
      position={[0, 0, -3]}
      castShadow
      receiveShadow
    >
      ARACORE
      <meshStandardMaterial
        color="#ffffff"
        metalness={0.8}
        roughness={0.2}
        emissive="#4f46e5"
        emissiveIntensity={0.2}
      />
    </Text3D>
  )
}

// Main 3D Scene Component
export default function ThreeScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#06b6d4" />

        {/* Environment */}
        <Environment preset="night" />

        {/* 3D Objects */}
        <FloatingObjects />
        <ParticleField />
        <AnimatedText />

        {/* Controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  )
}
