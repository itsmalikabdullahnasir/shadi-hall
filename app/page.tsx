"use client"

import Link from "next/link"
import { Menu, X, Phone, Mail, Clock } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">Elegance Halls</div>

          {/* Desktop Menu */}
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
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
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
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-b from-primary/10 to-background overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('/luxury-wedding-hall-decorated-for-celebration.jpg')` }}
        />

        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center gap-6 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold text-primary text-balance">Your Dream Wedding Awaits</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl text-balance">
            Create unforgettable memories in our luxurious wedding halls with world-class amenities and exceptional
            service
          </p>

          <div className="flex flex-col md:flex-row gap-4 mt-8">
            <Link
              href="/booking"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
            >
              Book Now
            </Link>
            <Link
              href="/halls"
              className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition"
            >
              Explore Halls
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary">Why Choose Elegance Halls?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "👥", title: "Large Capacity", desc: "Accommodate up to 1,500+ guests comfortably" },
              { icon: "🎨", title: "Custom Décor", desc: "Personalized decoration options for your theme" },
              { icon: "🍽️", title: "Premium Catering", desc: "In-house catering with diverse menu options" },
              { icon: "🎵", title: "Audio/Visual", desc: "State-of-the-art sound and lighting systems" },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 bg-background rounded-lg border border-border hover:border-secondary transition"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-primary">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Preview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary">Our Packages</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Basic", price: "Rs. 300,000", guests: "Up to 500", color: "border-border" },
              {
                name: "Deluxe",
                price: "Rs. 600,000",
                guests: "Up to 1,000",
                color: "border-secondary",
                featured: true,
              },
              { name: "Premium", price: "Rs. 1,000,000+", guests: "Up to 1,500", color: "border-accent" },
            ].map((pkg, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-lg border-2 ${pkg.color} ${pkg.featured ? "bg-muted shadow-lg transform scale-105" : "bg-background"} transition`}
              >
                <h3 className="text-2xl font-bold text-primary mb-2">{pkg.name}</h3>
                <p className="text-3xl font-bold text-secondary mb-4">{pkg.price}</p>
                <p className="text-muted-foreground mb-6">{pkg.guests}</p>
                <Link
                  href="/booking"
                  className={`w-full py-2 rounded-lg font-semibold transition ${
                    pkg.featured
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border border-primary text-primary hover:bg-primary/5"
                  }`}
                >
                  Select Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to Plan Your Perfect Event?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Get in touch with our team to discuss your requirements and receive a personalized quote
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/90 transition"
          >
            Contact Us Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-primary mb-4">Elegance Halls</h4>
              <p className="text-muted-foreground">Premium wedding venue in the heart of Pakistan</p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2 text-muted-foreground">
                <Link href="/halls" className="hover:text-primary transition">
                  Our Halls
                </Link>
                <Link href="/gallery" className="hover:text-primary transition">
                  Gallery
                </Link>
                <Link href="/testimonials" className="hover:text-primary transition">
                  Reviews
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Contact</h4>
              <div className="flex flex-col gap-3 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone size={18} /> <span>+92 300 1234567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={18} /> <span>info@elegancehalls.com</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Hours</h4>
              <div className="flex items-start gap-2 text-muted-foreground">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <p>Mon-Fri: 10 AM - 10 PM</p>
                  <p>Sat-Sun: 11 AM - 11 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 Elegance Wedding Halls. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
