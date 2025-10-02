"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Sparkles, Zap, Shield, Users } from "lucide-react"

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const faqData = [
    {
      icon: <Sparkles className="h-6 w-6" />,
      question: "Como funciona a plataforma educacional?",
      answer:
        "Nossa plataforma utiliza inteligência artificial para personalizar o aprendizado de cada estudante. Analisamos o desempenho individual e criamos trilhas de estudo adaptadas às necessidades específicas de cada usuário, garantindo máxima eficiência no aprendizado.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      question: "Quantos estudantes posso cadastrar na minha instituição?",
      answer:
        "Oferecemos planos flexíveis para instituições de todos os tamanhos. Desde escolas pequenas com 50 alunos até universidades com milhares de estudantes. Nosso plano empresarial suporta usuários ilimitados com recursos avançados de gestão.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      question: "Os dados dos estudantes estão seguros?",
      answer:
        "Sim! Utilizamos criptografia de ponta a ponta e seguimos rigorosamente a LGPD. Todos os dados são armazenados em servidores seguros no Brasil, com backup automático e monitoramento 24/7. A privacidade dos estudantes é nossa prioridade máxima.",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      question: "Posso integrar com outros sistemas educacionais?",
      answer:
        "Absolutamente! Nossa API permite integração com os principais sistemas de gestão educacional do mercado. Suportamos integração com Google Classroom, Moodle, Canvas e muitos outros. Nossa equipe técnica oferece suporte completo na implementação.",
    },
    {
      question: "Qual é o tempo de implementação?",
      answer:
        "A implementação básica leva de 1 a 3 dias úteis. Para instituições maiores com necessidades customizadas, o processo pode levar até 2 semanas. Oferecemos treinamento completo para professores e administradores durante todo o processo.",
    },
    {
      question: "Existe suporte técnico disponível?",
      answer:
        "Sim! Oferecemos suporte técnico 24/7 via chat, email e telefone. Nosso time de especialistas está sempre disponível para ajudar com qualquer dúvida ou problema. Também temos uma base de conhecimento completa e tutoriais em vídeo.",
    },
  ]

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "1200px" }}>
        {/* FAQ Floating Elements */}
        <div className="absolute animate-float-slow">
          <div className="w-64 h-64 relative">
            <div
              className="absolute inset-0 rounded-full opacity-20"
              style={{
                background: `conic-gradient(from 0deg, 
                  #1E40AF 0%, 
                  #F97316 25%, 
                  #1E40AF 50%, 
                  #F97316 75%, 
                  #1E40AF 100%)`,
                filter: "blur(2px)",
                transform: "rotateX(60deg) rotateY(20deg)",
                transformStyle: "preserve-3d",
              }}
            ></div>
          </div>
        </div>

        <div className="absolute top-20 right-20 animate-float-reverse">
          <div className="w-32 h-32 relative">
            <div
              className="absolute inset-0 rounded-full opacity-15"
              style={{
                background: `linear-gradient(45deg, #F97316, #1E40AF)`,
                filter: "blur(1px)",
                transform: "rotateX(-45deg) rotateY(-30deg)",
                transformStyle: "preserve-3d",
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-orange-400 via-blue-400 to-orange-400 bg-clip-text text-transparent">
              Perguntas
            </span>
            <span className="block text-white">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Encontre respostas para as dúvidas mais comuns sobre nossa plataforma educacional
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-orange-500/30 transition-all duration-300 overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  {item.icon && (
                    <div className="p-2 rounded-lg bg-gradient-to-r from-blue-600 to-orange-500">{item.icon}</div>
                  )}
                  <h3 className="text-lg font-semibold text-white">{item.question}</h3>
                </div>
                <div className="text-orange-400">
                  {openItems.includes(index) ? <ChevronUp className="h-6 w-6" /> : <ChevronDown className="h-6 w-6" />}
                </div>
              </button>

              {openItems.includes(index) && (
                <div className="px-6 pb-6 animate-fadeIn">
                  <div className="pl-14">
                    <p className="text-gray-300 leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600/20 to-orange-500/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">Ainda tem dúvidas?</h3>
            <p className="text-gray-300 mb-6">
              Nossa equipe está pronta para ajudar você a transformar a educação na sua instituição
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-200 shadow-lg">
              Falar com Especialista
            </button>
          </div>
        </div>
      </div>

      {/* Ambient lighting */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/10 via-transparent to-orange-900/5 pointer-events-none"></div>
    </section>
  )
}
