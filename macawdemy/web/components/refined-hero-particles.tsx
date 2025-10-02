"use client"

import { Button } from "@/components/ui/button"
import { Play, Heart } from "lucide-react"
import { DownloadButton } from "./aracore-buttons"
import OptimizedParticleScene from "./optimized-particle-scene"
import SimpleScrollParticles from "./simple-scroll-particles"
import { Suspense } from "react"

// Minimal loading component
function MinimalLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex space-x-1">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </div>
    </div>
  )
}

export function RefinedHeroParticles() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Main Particle Scene */}
      <Suspense fallback={<MinimalLoader />}>
        <OptimizedParticleScene />
      </Suspense>

      {/* Scroll Particles */}
      <SimpleScrollParticles />

      {/* Minimal overlay for text clarity */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/20 pointer-events-none"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-[2.7rem] md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
          <span className="block text-white">Democratização</span>
          <span className="bg-gradient-to-r from-orange-400 via-blue-400 to-orange-400 bg-clip-text text-transparent">
            da Educação de qualidade
          </span>
          <span className="block text-white">No Brasil.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
          <span className="block font-semibold text-white">Feito com grande amor por araras</span>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Heart className="h-6 w-6 text-red-500 animate-pulse" />
          </div>
          <span className="block font-normal text-gray-400 mt-2">para estudantes, professores e instituições.</span>
        </p>

        {/* Simple interaction hint */}
        <div className="mb-8">
          <p className="text-sm text-purple-300/60">Mova o mouse para interagir com as partículas</p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <DownloadButton />
          <Button
            variant="outline"
            className="border-2 border-white/20 text-white hover:bg-white/10 text-lg font-semibold px-8 py-4 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 group bg-transparent"
          >
            <Play className="h-5 w-5 mr-3" />
            Ver Demonstração
          </Button>
        </div>

        {/* Clean Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/8 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent mb-2">
              15K+
            </div>
            <div className="text-gray-400">Estudantes Conectados</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/8 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent mb-2">
              1000+
            </div>
            <div className="text-gray-400">Questões de vestibular</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/8 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent mb-2">
              99%
            </div>
            <div className="text-gray-400">Taxa de Aprovação</div>
          </div>
        </div>
      </div>
    </section>
  )
}
