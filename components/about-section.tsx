"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Sphere, MeshDistortMaterial } from "@react-three/drei"
import { Heart, Target, Users, Zap, Award, Globe } from "lucide-react"

// 3D Animated Sphere Component
function AnimatedSphere() {
  const sphereRef = useRef<any>(null)

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
      sphereRef.current.rotation.y = state.clock.elapsedTime * 0.2
      sphereRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    }
  })

  return (
    <Sphere ref={sphereRef} args={[1.2, 100, 200]} scale={1.5}>
      <MeshDistortMaterial color="#1E40AF" attach="material" distort={0.3} speed={2} roughness={0.1} metalness={0.8} />
    </Sphere>
  )
}

export default function AboutSection() {
  const stats = [
    { number: "15K+", label: "Estudantes Ativos", icon: <Users className="h-6 w-6" /> },
    { number: "500+", label: "Instituições Parceiras", icon: <Globe className="h-6 w-6" /> },
    { number: "98%", label: "Taxa de Satisfação", icon: <Award className="h-6 w-6" /> },
    { number: "24/7", label: "Suporte Disponível", icon: <Zap className="h-6 w-6" /> },
  ]

  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Missão",
      description:
        "Democratizar o acesso à educação de qualidade através da tecnologia, tornando o aprendizado mais eficiente e personalizado para cada estudante brasileiro.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Valores",
      description:
        "Acreditamos na educação como ferramenta de transformação social. Priorizamos a inovação, transparência e o impacto positivo na vida dos estudantes.",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Visão",
      description:
        "Ser a principal plataforma educacional do Brasil, conectando milhões de estudantes a oportunidades de aprendizado personalizadas e de alta qualidade.",
    },
  ]

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden py-20">
      {/* 3D Sphere Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div className="w-96 h-96">
          <Canvas camera={{ position: [0, 0, 4], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#F97316" />
            <AnimatedSphere />
          </Canvas>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="text-white">Sobre</span>
            <span className="bg-gradient-to-r from-orange-400 via-blue-400 to-orange-400 bg-clip-text text-transparent">
              {" "}
              Nós
            </span>
          </h2>
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Nossa missão é acelerar o desenvolvimento da educação brasileira através de soluções tecnológicas inovadoras
          </p>
        </div>

        {/* Mission Statement */}
        <div className="text-center mb-20">
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-12 border border-white/10 max-w-5xl mx-auto">
            <p className="text-xl text-gray-200 leading-relaxed mb-8">
              Melhores dados levam a modelos mais eficientes. Modelos eficientes levam a implementações mais rápidas.
              Ajudamos a entregar valor dos investimentos em educação mais rapidamente, fornecendo uma solução completa
              para gerenciar todo o ciclo de vida do aprendizado.
            </p>
            <div className="flex justify-center">
              <div className="bg-gradient-to-r from-blue-600 to-orange-500 p-1 rounded-full">
                <div className="bg-slate-900 rounded-full p-4">
                  <Heart className="h-8 w-8 text-orange-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/30 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-full bg-gradient-to-r from-blue-600 to-orange-500">{stat.icon}</div>
              </div>
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-orange-500/30 transition-all duration-300 hover:scale-105"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-orange-500">{value.icon}</div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">{value.title}</h3>
              <p className="text-gray-300 leading-relaxed text-center">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600/20 to-orange-500/20 backdrop-blur-sm rounded-3xl p-12 border border-white/10">
            <h3 className="text-3xl font-bold text-white mb-6">Nossa Equipe</h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Somos um time apaixonado por educação e tecnologia, trabalhando incansavelmente para transformar a forma
              como os brasileiros aprendem e ensinam.
            </p>
            <div className="flex justify-center items-center gap-3">
              <span className="text-lg text-gray-300">Feito com</span>
              <Heart className="h-6 w-6 text-red-500 animate-pulse" />
              <span className="text-lg text-gray-300">por araras em</span>
              <span className="text-lg font-semibold text-orange-400">São Paulo, Brasil</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient lighting */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/10 via-transparent to-orange-900/5 pointer-events-none"></div>
    </section>
  )
}
