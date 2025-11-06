"use client"

import { Navbar } from "@/components/navbar"
import Link from "next/link"
import { useState } from "react"

const hallsData = [
  {
    id: 1,
    name: "Grand Ballroom",
    image: "/elegant-grand-ballroom-wedding-hall.jpg",
    capacity: "1200+",
    price: "Rs. 800,000",
    features: ["Air Conditioning", "In-house Catering", "Parking", "Sound System", "Elegant Décor"],
    description: "Our flagship grand ballroom with crystal chandeliers and marble floors",
  },
  {
    id: 2,
    name: "Royal Mehendi Hall",
    image: "/traditional-mehendi-hall-decorated-pakistan.jpg",
    capacity: "600+",
    price: "Rs. 500,000",
    features: ["Open Air", "Colorful Decorations", "Outdoor Seating", "Bar Counter", "Dance Floor"],
    description: "Perfect for traditional Mehendi celebrations with vibrant atmosphere",
  },
  {
    id: 3,
    name: "Premium Banquet",
    image: "/banquet-hall-luxury-wedding-venue.jpg",
    capacity: "800+",
    price: "Rs. 600,000",
    features: ["Modern Interior", "Multi-Use Space", "LED Wall", "Kitchen Facilities", "VIP Lounge"],
    description: "Versatile banquet hall suitable for all types of events",
  },
  {
    id: 4,
    name: "Intimate Garden Venue",
    image: "/garden-wedding-venue-pakistan-outdoor.jpg",
    capacity: "300+",
    price: "Rs. 350,000",
    features: ["Outdoor Setting", "Natural Lighting", "Landscaped Garden", "Covered Pavilion", "Fire Pit"],
    description: "Cozy garden setting for intimate gatherings and small celebrations",
  },
]

export default function HallsPage() {
  const [filters, setFilters] = useState({ capacity: "", budget: "" })
  const [expandedHall, setExpandedHall] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Wedding Halls</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Explore our collection of beautifully designed halls, each offering unique ambiance and world-class
            facilities
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Filter by Guest Count</label>
              <select
                value={filters.capacity}
                onChange={(e) => setFilters({ ...filters, capacity: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground"
              >
                <option value="">All Capacities</option>
                <option value="small">Up to 300</option>
                <option value="medium">300 - 600</option>
                <option value="large">600 - 1000</option>
                <option value="xlarge">1000+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Filter by Budget</label>
              <select
                value={filters.budget}
                onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground"
              >
                <option value="">All Budgets</option>
                <option value="budget">Up to Rs. 400,000</option>
                <option value="mid">Rs. 400,000 - 700,000</option>
                <option value="premium">Rs. 700,000+</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Halls Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hallsData.map((hall) => (
              <div
                key={hall.id}
                className="bg-card rounded-lg border border-border overflow-hidden hover:border-secondary transition group"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={hall.image || "/placeholder.svg"}
                    alt={hall.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-2">{hall.name}</h3>
                  <p className="text-muted-foreground mb-4">{hall.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border">
                    <div>
                      <p className="text-sm text-muted-foreground">Capacity</p>
                      <p className="text-lg font-semibold text-primary">{hall.capacity} Guests</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Starting Price</p>
                      <p className="text-lg font-semibold text-secondary">{hall.price}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm font-semibold text-primary mb-3">Key Features:</p>
                    <div className="flex flex-wrap gap-2">
                      {hall.features.map((feature, idx) => (
                        <span key={idx} className="px-3 py-1 bg-muted text-sm rounded-full text-foreground">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/booking?hall=${hall.id}`}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition text-center"
                  >
                    Book This Hall
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Comparison */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Package Comparison</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-primary/10">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-primary">Feature</th>
                  <th className="px-4 py-3 text-center font-semibold text-primary">Basic</th>
                  <th className="px-4 py-3 text-center font-semibold text-primary">Deluxe</th>
                  <th className="px-4 py-3 text-center font-semibold text-primary">Premium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Hall Rental", basic: "6 Hours", deluxe: "8 Hours", premium: "Full Day" },
                  { feature: "Capacity", basic: "Up to 500", deluxe: "Up to 1000", premium: "1000+" },
                  { feature: "Catering", basic: "Standard Menu", deluxe: "Premium Menu", premium: "Customized Menu" },
                  { feature: "Décor", basic: "Basic Setup", deluxe: "Designer Décor", premium: "Luxury Theme" },
                  { feature: "Sound & Lights", basic: "Standard", deluxe: "Premium", premium: "Professional Grade" },
                  { feature: "Parking", basic: "Limited", deluxe: "Ample", premium: "VIP Parking" },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-background/50">
                    <td className="px-4 py-3 font-semibold text-primary">{row.feature}</td>
                    <td className="px-4 py-3 text-center">{row.basic}</td>
                    <td className="px-4 py-3 text-center">{row.deluxe}</td>
                    <td className="px-4 py-3 text-center">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Not Sure Which Hall is Right for You?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our team can help you choose the perfect venue based on your requirements and budget
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
          >
            Get Expert Advice
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-primary mb-4">Elegance Halls</h4>
              <p className="text-muted-foreground text-sm">Premium wedding venue in Pakistan</p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2 text-muted-foreground text-sm">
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
              <div className="text-muted-foreground text-sm">
                <p>+92 300 1234567</p>
                <p>info@elegancehalls.com</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Follow Us</h4>
              <div className="text-muted-foreground text-sm">
                <p>Facebook</p>
                <p>Instagram</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; 2025 Elegance Wedding Halls. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
