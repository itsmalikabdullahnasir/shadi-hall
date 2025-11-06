"use client"

import { Navbar } from "@/components/navbar"
import { Award, Users, Heart, Zap } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">About Elegance Halls</h1>
          <p className="text-lg text-muted-foreground">Creating unforgettable moments for 15+ years</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 2008, Elegance Halls began as a vision to create the most sophisticated and luxurious wedding
                venue in Karachi. What started as a single elegant ballroom has grown into a premier destination for
                celebrations.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our commitment to excellence, attention to detail, and customer satisfaction have made us the preferred
                choice for thousands of families celebrating their most cherished moments.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we operate multiple world-class venues, each offering unique ambiance and amenities tailored to
                make every celebration truly memorable.
              </p>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg overflow-hidden">
              <img
                src="/placeholder.svg?key=b7m2k"
                alt="Elegance Halls History"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "Excellence", desc: "We maintain the highest standards in every aspect" },
              { icon: Users, title: "Customer First", desc: "Your satisfaction is our top priority" },
              { icon: Heart, title: "Passion", desc: "We care deeply about making your day special" },
              { icon: Zap, title: "Innovation", desc: "We continuously improve our services" },
            ].map((value, idx) => {
              const Icon = value.icon
              return (
                <div key={idx} className="bg-background rounded-lg p-6 text-center">
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-primary mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Awards & Recognition</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { year: "2023", award: "Best Wedding Venue - Karachi Wedding Awards" },
              { year: "2022", award: "Premier Catering Excellence - Pakistan Event Awards" },
              { year: "2021", award: "Customer Choice Award - Wedding Industry Reviews" },
              { year: "2020", award: "Luxury Venue of the Year - Decor & Design" },
              { year: "2019", award: "Best Service Excellence - Event Management Council" },
              { year: "2018", award: "Innovation in Wedding Planning - Industry Awards" },
            ].map((item, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-secondary mb-2">{item.year}</p>
                <p className="text-primary font-semibold">{item.award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Malik Ahmad", role: "Founder & CEO", image: "/placeholder.svg?key=c4x9f" },
              { name: "Saira Khan", role: "Operations Manager", image: "/placeholder.svg?key=r2j7s" },
              { name: "Hassan Raza", role: "Event Coordinator", image: "/placeholder.svg?key=n8v3h" },
              { name: "Amina Fatima", role: "Catering Head", image: "/placeholder.svg?key=p5q6w" },
            ].map((member, idx) => (
              <div
                key={idx}
                className="bg-background rounded-lg overflow-hidden border border-border hover:border-secondary transition group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <p className="font-bold text-primary">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Experience Elegance</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Let our team help you create an unforgettable celebration
          </p>
          <button className="inline-block px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/90 transition">
            Schedule a Visit
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; 2025 Elegance Wedding Halls. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
