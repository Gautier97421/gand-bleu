"use client"

import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <div className="w-12 h-12 bg-transparent rounded-full flex items-center justify-center">
            <source src="/placeholder-logo.png"/>
          </div>
        </div>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => scrollToSection("reservation")}
            className="text-white hover:text-blue-200 transition-colors font-medium"
          >
            Réserver
          </button>
          <button
            onClick={() => scrollToSection("boats")}
            className="text-white hover:text-blue-200 transition-colors font-medium"
          >
            Nos bateaux
          </button>
        </nav>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-white">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-slate-900/95 backdrop-blur-sm border-l border-white/10">
            <div className="flex flex-col space-y-6 mt-8">
              <button
                onClick={() => scrollToSection("reservation")}
                className="text-white hover:text-blue-200 transition-colors font-medium text-left"
              >
                Réserver
              </button>
              <button
                onClick={() => scrollToSection("boats")}
                className="text-white hover:text-blue-200 transition-colors font-medium text-left"
              >
                Nos bateaux
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}