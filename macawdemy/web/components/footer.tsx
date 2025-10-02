"use client"

import { Heart, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  const productLinks = [
    { name: "Plataforma Web", href: "#" },
    { name: "App Mobile", href: "#" },
    { name: "API Educacional", href: "#" },
    { name: "Analytics", href: "#" },
  ]

  const companyLinks = [
    { name: "Sobre Nós", href: "#about" },
    { name: "Carreiras", href: "#" },
    { name: "Segurança", href: "#" },
    { name: "Termos", href: "#" },
    { name: "Privacidade", href: "#" },
  ]

  const resourceLinks = [
    { name: "Blog", href: "#" },
    { name: "Contato", href: "#" },
    { name: "Suporte", href: "#" },
    { name: "Documentação", href: "#" },
    { name: "Status", href: "#" },
  ]

  const guideLinks = [
    { name: "Guia do Professor", href: "#" },
    { name: "Guia do Estudante", href: "#" },
    { name: "Implementação", href: "#" },
    { name: "Melhores Práticas", href: "#" },
  ]

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 border-t border-white/10">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 animate-float-slow opacity-20">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-600 to-orange-500 blur-xl"></div>
        </div>
        <div className="absolute bottom-10 right-10 animate-float-reverse opacity-20">
          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-orange-500 to-blue-600 blur-xl"></div>
        </div>
      </div>

      <div className="relative z-10 px-4 py-16 max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-orange-500 shadow-lg">
                <Image src="/logo.png" width={48} height={48} alt="Logo" priority />
              </div>
              <span className="text-xl font-bold text-white">Aracore</span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Democratizando a educação de qualidade no Brasil através da tecnologia e inovação.
            </p>
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="h-4 w-4 text-orange-400" />
              <span className="text-sm">São Paulo, Brasil</span>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Produtos</h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Empresa</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Recursos</h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Guias</h3>
            <ul className="space-y-3">
              {guideLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Section */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-600 to-orange-500">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-white text-sm">contato@aracore.com.br</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-600 to-orange-500">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Telefone</p>
                <p className="text-white text-sm">+55 (11) 9999-9999</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-400 text-sm">Siga-nos:</span>
              <div className="flex gap-3">
                <Link
                  href="#"
                  className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 transition-colors duration-200"
                >
                  <Twitter className="h-4 w-4 text-gray-400 hover:text-orange-400" />
                </Link>
                <Link
                  href="#"
                  className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 transition-colors duration-200"
                >
                  <Instagram className="h-4 w-4 text-gray-400 hover:text-orange-400" />
                </Link>
                <Link
                  href="#"
                  className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 transition-colors duration-200"
                >
                  <Linkedin className="h-4 w-4 text-gray-400 hover:text-orange-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm">Made with great love by araras</span>
            <Heart className="h-4 w-4 text-red-500 animate-pulse" />
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <span>Copyright © 2025 Aracore. Todos os direitos reservados.</span>
            <Link href="#" className="hover:text-orange-400 transition-colors duration-200">
              Termos de Uso & Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
