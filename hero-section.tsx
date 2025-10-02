"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import { DownloadButton } from "./components/aracore-buttons"

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* 3D Organic Shapes - Scale.com Style */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Main Large Curved Tube */}
        <div className="absolute animate-float-organic transform-gpu">
          <div className="relative">
            {/* Tube body with 3D effect */}
            <div className="w-96 h-96 relative">
              {/* Main tube shape */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(from 0deg, 
                    #8b5cf6 0%, 
                    #3b82f6 15%, 
                    #06b6d4 30%, 
                    #10b981 45%, 
                    #f59e0b 60%, 
                    #ef4444 75%, 
                    #ec4899 90%, 
                    #8b5cf6 100%)`,
                  clipPath: "ellipse(45% 45% at 50% 50%)",
                  filter: "blur(1px)",
                  transform: "rotateX(60deg) rotateY(15deg) rotateZ(-10deg)",
                  transformStyle: "preserve-3d",
                }}
              ></div>

              {/* Inner shadow for depth */}
              <div
                className="absolute inset-8 rounded-full bg-black"
                style={{
                  clipPath: "ellipse(40% 40% at 50% 50%)",
                  transform: "rotateX(60deg) rotateY(15deg) rotateZ(-10deg)",
                  transformStyle: "preserve-3d",
                }}
              ></div>

              {/* Highlight for 3D effect */}
              <div
                className="absolute inset-0 rounded-full opacity-30"
                style={{
                  background: `conic-gradient(from 45deg, 
                    transparent 0%, 
                    rgba(139, 92, 246, 0.8) 25%, 
                    rgba(59, 130, 246, 0.8) 50%, 
                    transparent 75%, 
                    transparent 100%)`,
                  clipPath: "ellipse(45% 45% at 50% 50%)",
                  transform: "rotateX(60deg) rotateY(15deg) rotateZ(-10deg)",
                  transformStyle: "preserve-3d",
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Smaller Curved Tube - Top Right */}
        <div className="absolute top-16 right-24 animate-float-organic-2 transform-gpu">
          <div className="relative">
            <div className="w-64 h-64 relative">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(from 180deg, 
                    #ec4899 0%, 
                    #8b5cf6 20%, 
                    #3b82f6 40%, 
                    #06b6d4 60%, 
                    #10b981 80%, 
                    #ec4899 100%)`,
                  clipPath: "ellipse(40% 40% at 50% 50%)",
                  filter: "blur(0.5px)",
                  transform: "rotateX(-45deg) rotateY(-20deg) rotateZ(25deg)",
                  transformStyle: "preserve-3d",
                }}
              ></div>

              <div
                className="absolute inset-6 rounded-full bg-black"
                style={{
                  clipPath: "ellipse(35% 35% at 50% 50%)",
                  transform: "rotateX(-45deg) rotateY(-20deg) rotateZ(25deg)",
                  transformStyle: "preserve-3d",
                }}
              ></div>

              <div
                className="absolute inset-0 rounded-full opacity-40"
                style={{
                  background: `conic-gradient(from 90deg, 
                    transparent 0%, 
                    rgba(236, 72, 153, 0.6) 30%, 
                    rgba(139, 92, 246, 0.6) 60%, 
                    transparent 90%, 
                    transparent 100%)`,
                  clipPath: "ellipse(40% 40% at 50% 50%)",
                  transform: "rotateX(-45deg) rotateY(-20deg) rotateZ(25deg)",
                  transformStyle: "preserve-3d",
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Medium Tube - Bottom Left */}
        <div className="absolute bottom-32 left-16 animate-float-organic-3 transform-gpu">
          <div className="relative">
            <div className="w-48 h-48 relative">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(from 270deg, 
                    #06b6d4 0%, 
                    #3b82f6 25%, 
                    #8b5cf6 50%, 
                    #ec4899 75%, 
                    #06b6d4 100%)`,
                  clipPath: "ellipse(45% 45% at 50% 50%)",
                  filter: "blur(0.8px)",
                  transform: "rotateX(30deg) rotateY(45deg) rotateZ(-15deg)",
                  transformStyle: "preserve-3d",
                }}
              ></div>

              <div
                className="absolute inset-4 rounded-full bg-black"
                style={{
                  clipPath: "ellipse(40% 40% at 50% 50%)",
                  transform: "rotateX(30deg) rotateY(45deg) rotateZ(-15deg)",
                  transformStyle: "preserve-3d",
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Additional ambient shapes */}
        <div className="absolute top-1/2 right-1/3 animate-float-organic-4 transform-gpu opacity-60">
          <div className="w-32 h-32 relative">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(from 45deg, 
                  #8b5cf6 0%, 
                  #06b6d4 50%, 
                  #8b5cf6 100%)`,
                clipPath: "ellipse(50% 50% at 50% 50%)",
                transform: "rotateX(-60deg) rotateY(30deg)",
                transformStyle: "preserve-3d",
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-[2.7rem] md:text-2lx lg:text-5xl font-bold text-white mb-8 leading-tight">
          <span className="block text-white">Democratização</span>
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            da Educação de qualidade
          </span>
          <span className="block text-white">No Brasil.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-2xl text-gray-500 mb-12 max-w-4xl mx-auto leading-relaxed">
          <span className="block font-semibold text-[#f5f5f5]">Feito com grande amor por araras.</span>
          <span className="block font-normal text-[#f5f5f58c]">para estudantes, professores e instituições.</span>
        </p>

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

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              15K+
            </div>
            <div className="text-gray-400">Estudantes Conectados</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
              1000+
            </div>
            <div className="text-gray-400">Questões de vestibular</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
              99%
            </div>
            <div className="text-gray-400">Taxa de Aprovação</div>
          </div>
        </div>
      </div>

      {/* Ambient lighting */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/5 via-transparent to-transparent pointer-events-none"></div>
    </section>
  )
}
