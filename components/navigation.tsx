'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-primary-foreground font-serif text-lg font-bold">S</span>
            </div>
            <span className="font-serif text-xl font-bold text-foreground">Sunny Travel</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#" className="text-foreground hover:text-primary transition">Destinations</Link>
            <Link href="#" className="text-foreground hover:text-primary transition">Hotels</Link>
            <Link href="#" className="text-foreground hover:text-primary transition">Reviews</Link>
            <Link href="#" className="text-foreground hover:text-primary transition">Deals</Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded hover:opacity-90 transition font-medium">
              Book Luxury Hotels
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <Link href="#" className="block py-2 text-foreground hover:text-primary">Destinations</Link>
            <Link href="#" className="block py-2 text-foreground hover:text-primary">Hotels</Link>
            <Link href="#" className="block py-2 text-foreground hover:text-primary">Reviews</Link>
            <Link href="#" className="block py-2 text-foreground hover:text-primary">Deals</Link>
            <button className="w-full mt-4 bg-primary text-primary-foreground px-6 py-2 rounded hover:opacity-90 transition font-medium">
              Book Luxury Hotels
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
