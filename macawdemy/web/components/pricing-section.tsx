"use client"

import { Check, X, Star, Zap, Crown } from "lucide-react"
import { AracoreButton } from "./aracore-buttons"

export default function PricingSection() {
  const pricingTiers = [
    {
      name: "Estudante",
      price: "Gratuito",
      period: "",
      description: "Perfeito para começar sua jornada educacional",
      icon: <Star className="h-6 w-6" />,
      features: [
        "Acesso a 5 cursos básicos",
        "Certificados digitais",
        "Suporte por email",
        "Progresso individual",
        "Exercícios interativos",
      ],
      limitations: ["Sem acesso a cursos premium", "Limite de 2 projetos", "Sem mentoria personalizada"],
      buttonText: "Começar Grátis",
      buttonVariant: "secondary" as const,
      popular: false,
    },
    {
      name: "Profissional",
      price: "R$ 49",
      period: "/mês",
      description: "Para profissionais que buscam crescimento acelerado",
      icon: <Zap className="h-6 w-6" />,
      features: [
        "Acesso ilimitado a todos os cursos",
        "Certificados reconhecidos",
        "Suporte prioritário 24/7",
        "Projetos ilimitados",
        "Mentoria em grupo",
        "Analytics avançados",
        "Acesso antecipado a novos cursos",
        "Comunidade exclusiva",
      ],
      limitations: [],
      buttonText: "Assinar Agora",
      buttonVariant: "primary" as const,
      popular: true,
    },
    {
      name: "Empresarial",
      price: "R$ 199",
      period: "/mês",
      description: "Solução completa para equipes e organizações",
      icon: <Crown className="h-6 w-6" />,
      features: [
        "Tudo do plano Profissional",
        "Dashboard administrativo",
        "Relatórios personalizados",
        "Integração com LMS",
        "Mentoria individual",
        "Treinamentos customizados",
        "API dedicada",
        "Gerente de sucesso",
        "SLA garantido",
      ],
      limitations: [],
      buttonText: "Falar com Vendas",
      buttonVariant: "promotional" as const,
      popular: false,
    },
  ]

  return (
    <section className="relative min-h-screen bg-black overflow-hidden py-20">
      {/* Background Animation Elements */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "1200px" }}>
        {/* Smaller animated elements for pricing section */}
        <div className="absolute pricing-torus-1">
          <div className="torus-container">
            <div className="torus-shape torus-small opacity-30">
              <div className="torus-inner"></div>
              <div className="torus-highlight"></div>
            </div>
          </div>
        </div>

        <div className="absolute pricing-torus-2">
          <div className="torus-container">
            <div className="torus-shape torus-medium opacity-20">
              <div className="torus-inner"></div>
              <div className="torus-highlight"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Planos
            </span>
            <span className="block text-white">Educacionais</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Escolha o plano ideal para acelerar seu aprendizado e alcançar seus objetivos educacionais
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {pricingTiers.map((tier, index) => (
            <div
              key={tier.name}
              className={`relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border transition-all duration-300 hover:bg-white/10 hover:scale-105 ${
                tier.popular
                  ? "border-blue-500/50 shadow-2xl shadow-blue-500/20 lg:scale-105"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Mais Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <div
                    className={`p-3 rounded-2xl ${
                      tier.popular ? "bg-gradient-to-r from-blue-500 to-purple-500" : "bg-gray-800"
                    }`}
                  >
                    {tier.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-gray-400 mb-4">{tier.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  {tier.period && <span className="text-gray-400 ml-1">{tier.period}</span>}
                </div>
              </div>

              {/* Features List */}
              <div className="mb-8">
                <ul className="space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                  {tier.limitations.map((limitation, limitIndex) => (
                    <li key={limitIndex} className="flex items-start gap-3">
                      <X className="h-5 w-5 text-gray-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-500">{limitation}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <AracoreButton variant={tier.buttonVariant} className="w-full justify-center">
                  {tier.buttonText}
                </AracoreButton>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Garantia de 30 dias</h3>
            <p className="text-gray-300 mb-6">
              Experimente qualquer plano por 30 dias. Se não ficar satisfeito, devolvemos 100% do seu dinheiro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AracoreButton variant="secondary">Falar com Suporte</AracoreButton>
              <AracoreButton variant="promotional">
                <span className="text-gray-300">Precisa de ajuda?</span>
                <span className="text-gray-400">|</span>
                <span className="text-blue-400 font-medium">Agende uma demo</span>
              </AracoreButton>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient lighting */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/8 via-blue-900/4 to-transparent pointer-events-none"></div>
    </section>
  )
}
