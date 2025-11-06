"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          Elegance Halls
        </Link>

        <div className="hidden md:flex gap-8">
          <Link href="/" className="text-foreground hover:text-primary transition">
            Home
          </Link>
          <Link href="/halls" className="text-foreground hover:text-primary transition">
            Halls
          </Link>
          <Link href="/gallery" className="text-foreground hover:text-primary transition">
            Gallery
          </Link>
          <Link href="/testimonials" className="text-foreground hover:text-primary transition">
            Testimonials
          </Link>
          <Link href="/contact" className="text-foreground hover:text-primary transition">
            Contact
          </Link>
          <Link
            href="/booking"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
          >
            Book Now
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-muted/50">
          <div className="flex flex-col gap-4 px-4 py-4">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/halls" className="text-foreground hover:text-primary transition">
              Halls
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition">
              Gallery
            </Link>
            <Link href="/testimonials" className="text-foreground hover:text-primary transition">
              Testimonials
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition">
              Contact
            </Link>
            <Link
              href="/booking"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
