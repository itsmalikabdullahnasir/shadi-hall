"use client"

import { Navbar } from "@/components/navbar"
import { useState } from "react"
import { Play } from "lucide-react"

const galleryItems = [
  { id: 1, type: "image", category: "décor", title: "Elegant Gold Décor", image: "/elegant-gold-wedding-hall-decoration.jpg" },
  {
    id: 2,
    type: "image",
    category: "ceremonies",
    title: "Beautiful Ceremony Setup",
    image: "/wedding-ceremony-setup-pakistan.jpg",
  },
  { id: 3, type: "image", category: "catering", title: "Premium Meal Setup", image: "/luxury-wedding-dinner-catering-setup.jpg" },
  { id: 4, type: "image", category: "décor", title: "Modern Lighting", image: "/wedding-lighting-effects-hall-decoration.jpg" },
  { id: 5, type: "image", category: "events", title: "Grand Reception", image: "/wedding-reception-hall-celebration.jpg" },
  { id: 6, type: "image", category: "catering", title: "Gourmet Dishes", image: "/luxury-wedding-food-catering-menu.jpg" },
  { id: 7, type: "image", category: "ceremonies", title: "Mehendi Function", image: "/traditional-mehendi-ceremony-decoration.jpg" },
  { id: 8, type: "image", category: "décor", title: "Floral Arrangements", image: "/wedding-floral-decorations-elegant-arrangement.jpg" },
]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<(typeof galleryItems)[0] | null>(null)

  const categories = ["all", "décor", "ceremonies", "catering", "events"]

  const filteredItems =
    selectedCategory === "all" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Gallery</h1>
          <p className="text-lg text-muted-foreground">
            Browse photos from our past events to inspire your celebration
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition capitalize ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-background border border-border text-foreground hover:border-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="relative group cursor-pointer overflow-hidden rounded-lg"
              >
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition">
                    <Play size={40} className="text-white fill-white" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-white font-semibold">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.image || "/placeholder.svg"}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-200"
            >
              ✕
            </button>
            <p className="text-white mt-4 text-center text-lg font-semibold">{selectedImage.title}</p>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Love What You See?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start planning your event and let our team create something equally spectacular for you
          </p>
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition">
            Book a Consultation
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
