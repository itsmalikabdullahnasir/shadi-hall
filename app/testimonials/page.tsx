"use client"

import { Navbar } from "@/components/navbar"
import { useState } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Ayesha Khan",
    event: "Wedding Reception 2024",
    rating: 5,
    image: "/placeholder.svg?key=k8p0v",
    text: "Elegance Halls made our wedding day absolutely magical! The staff was professional, the décor was stunning, and every detail was perfect. We cannot recommend them highly enough!",
  },
  {
    id: 2,
    name: "Ahmed Ali",
    event: "Mehendi 2024",
    rating: 5,
    image: "/placeholder.svg?key=q2z3f",
    text: "The outdoor Mehendi setup was breathtaking. The catering was delicious, and the team handled everything so smoothly. Our guests are still talking about how wonderful the venue was!",
  },
  {
    id: 3,
    name: "Fatima Malik",
    event: "Engagement Party 2024",
    rating: 4,
    image: "/placeholder.svg?key=m9n4l",
    text: "Great venue with excellent facilities. The team was very cooperative and accommodated all our special requests. Would definitely book again for future events.",
  },
  {
    id: 4,
    name: "Hassan Raza",
    event: "Wedding Reception 2024",
    rating: 5,
    image: "/placeholder.svg?key=p5x7w",
    text: "Outstanding service from start to finish. The Grand Ballroom was perfectly decorated, and the catering exceeded our expectations. Best wedding venue in the city!",
  },
  {
    id: 5,
    name: "Zainab Hassan",
    event: "Walima 2024",
    rating: 5,
    image: "/placeholder.svg?key=d2k6h",
    text: "Everything was perfect! From the booking process to the event day, the team was incredibly professional and helpful. Our Walima was absolutely memorable.",
  },
  {
    id: 6,
    name: "Muhammad Saif",
    event: "Wedding Reception 2024",
    rating: 5,
    image: "/placeholder.svg?key=j3q8n",
    text: "The best investment we made for our wedding. Elegance Halls provided premium service, beautiful ambiance, and made sure everything was stress-free for us.",
  },
]

export default function TestimonialsPage() {
  const [filterRating, setFilterRating] = useState(0)

  const filteredTestimonials = filterRating > 0 ? testimonials.filter((t) => t.rating >= filterRating) : testimonials

  const avgRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Customer Testimonials</h1>
          <p className="text-lg text-muted-foreground">
            Hear from our happy customers about their unforgettable experiences at Elegance Halls
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">{testimonials.length}+</p>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-secondary mb-2">{avgRating}</p>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent mb-2">99%</p>
              <p className="text-muted-foreground">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilterRating(0)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                filterRating === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted border border-border text-foreground hover:border-primary"
              }`}
            >
              All Reviews
            </button>
            {[5, 4, 3].map((rating) => (
              <button
                key={rating}
                onClick={() => setFilterRating(rating)}
                className={`px-6 py-2 rounded-full font-semibold transition flex items-center gap-2 ${
                  filterRating === rating
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted border border-border text-foreground hover:border-primary"
                }`}
              >
                {rating === 5 ? "5 Stars" : `${rating}+ Stars`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-card border border-border rounded-lg p-6 hover:border-secondary transition group"
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < testimonial.rating ? "fill-secondary text-secondary" : "text-border"}
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-6 border-t border-border">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-primary">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Video Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Our Dream Wedding", client: "Ayesha & Ahmed" },
              { title: "Perfect Mehendi Experience", client: "Fatima & Family" },
            ].map((video, idx) => (
              <div
                key={idx}
                className="relative h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg overflow-hidden group cursor-pointer"
              >
                <img
                  src={`/generic-placeholder-graphic.png?key=${["l2p9x", "w5r8v"][idx]}`}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition">
                    <svg className="w-8 h-8 ml-1 text-primary fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-semibold">{video.title}</p>
                  <p className="text-white/80 text-sm">{video.client}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Join Our List of Happy Customers</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Make your special day unforgettable with Elegance Halls
          </p>
          <button className="inline-block px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/90 transition">
            Book Your Event Today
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
