"use client"

import { Menu, Smartphone } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Image from "next/image"
export default function Navbar() {
  const navigationLinks = [
    { name: "Produtos", href: "#produto" },
    { name: "FAQ", href: "#" },
    { name: "Quem somos nós", href: "#" },
  ]

  return (
    <div className="w-full p-4 md:p-6">
      <header className="w-full bg-black/95 backdrop-blur-md border border-gray-800/50 shadow-lg shadow-blue-600/20 rounded-2xl ">
        <div className="flex h-16 items-center justify-between px-4 md:px-6 lg:px-8 max-w-7xl mx-auto relative">
          {/* Mobile */}

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="bg-black/95 backdrop-blur-md border-gray-800/50 shadow-2xl rounded-r-2xl flex flex-col"
            >
              <Link href="/" className="flex items-center justify-center gap-3 mb-8 pb-4 border-b border-gray-800">
                <div className="flex h-12 w-12 items-center justify-center rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 shadow-lg shadow-blue-500/25">
                  <Image src="/logo.png" width={48} height={48} alt="Logo" priority />
                </div>
              </Link>
              <nav className="flex flex-col gap-2 mb-8">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-all duration-200 text-base px-4 py-3 rounded-lg hover:bg-gray-800/30 border border-transparent hover:border-gray-700/50"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto pt-4 border-t border-gray-800">
                <Button className="w-full bg-white text-black hover:bg-gray-100 justify-center rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 py-3">
                  <Smartphone className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <div className="flex-1 flex justify-center lg:flex-none lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
            <Link href="/" className="flex items-center hover:scale-110 transition-all duration-300">
              <div className="flex h-10 w-10 items-center justify-center rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 shadow-lg shadow-blue-500/25">
                <Image src="/logo.png" width={40} height={40} alt="Logo" priority />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigationLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white transition-all duration-200 ease-out text-sm font-medium px-3 py-2 rounded-lg hover:bg-white"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <Button className=" cursor-pointer bg-white text-black hover:bg-gray-100 text-sm font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200/20">
              <Smartphone className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
      </header>
    </div>
  )
}
