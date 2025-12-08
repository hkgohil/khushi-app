"use client"

import { Phone, Menu } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex-1">
          <h1 className="font-playfair text-2xl font-bold text-primary">Khushi Ladies Tailor</h1>
          <p className="text-xs text-muted-foreground">By Mayurbhai Gohil • Custom Stitching</p>
        </div>

        {/* Desktop Call Button */}
        <button
          onClick={() => (window.location.href = "tel:+919714015162")}
          className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-primary/90 transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span className="text-sm font-medium">Call Now</span>
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Mobile Call Button */}
      {isOpen && (
        <div className="md:hidden border-t border-border px-4 py-3 bg-secondary">
          <button
            onClick={() => (window.location.href = "tel:+1234567890")}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-primary/90 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm font-medium">Call Now</span>
          </button>
        </div>
      )}
    </header>
  )
}
