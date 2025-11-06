"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { useState } from "react"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground">
            Get in touch with our team for inquiries, quotes, or any questions
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Call Us</h3>
              <p className="text-muted-foreground mb-4">Speak with our team directly</p>
              <p className="text-lg font-semibold text-primary">+92 300 1234567</p>
              <p className="text-sm text-muted-foreground mt-2">+92 21 1234567</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <div className="inline-block p-4 bg-secondary/10 rounded-full mb-4">
                <Mail className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Email Us</h3>
              <p className="text-muted-foreground mb-4">We reply within 24 hours</p>
              <p className="text-lg font-semibold text-primary">info@elegancehalls.com</p>
              <p className="text-sm text-muted-foreground mt-2">bookings@elegancehalls.com</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <div className="inline-block p-4 bg-accent/10 rounded-full mb-4">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Visit Us</h3>
              <p className="text-muted-foreground mb-4">Come see our venue</p>
              <p className="text-lg font-semibold text-primary">Elegance Wedding Halls</p>
              <p className="text-sm text-muted-foreground mt-2">Plot 123, Wedding Lane, Karachi</p>
            </div>
          </div>

          {/* Contact Form & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                    placeholder="Your subject"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary h-32"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
                >
                  Send Message
                </button>
              </form>

              {submitted && (
                <div className="mt-4 p-4 bg-green-100 border border-green-300 rounded-lg">
                  <p className="text-green-800 font-semibold">
                    ✓ Message sent successfully! We'll get back to you soon.
                  </p>
                </div>
              )}
            </div>

            {/* Info & Hours */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Hours & Location</h2>

              <div className="bg-muted rounded-lg p-8 mb-6">
                <div className="flex items-start gap-4 mb-6">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-primary mb-2">Operating Hours</h3>
                    <p className="text-muted-foreground">Monday - Friday: 10:00 AM - 10:00 PM</p>
                    <p className="text-muted-foreground">Saturday - Sunday: 11:00 AM - 11:00 PM</p>
                    <p className="text-muted-foreground text-sm mt-2">Extended hours available for events</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-primary mb-2">Our Location</h3>
                    <p className="text-muted-foreground">Elegance Wedding Halls</p>
                    <p className="text-muted-foreground">Plot 123, Wedding Lane</p>
                    <p className="text-muted-foreground">Karachi, Pakistan</p>
                    <button className="mt-3 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition">
                      View on Map
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Contact Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://wa.me/923001234567"
                  className="py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition text-center"
                >
                  WhatsApp Us
                </a>
                <a
                  href="tel:+923001234567"
                  className="py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition text-center"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              {
                q: "How far in advance should I book?",
                a: "We recommend booking 3-6 months in advance during peak wedding season. However, we do accommodate last-minute bookings based on availability.",
              },
              {
                q: "Do you provide catering services?",
                a: "Yes, we offer in-house catering with diverse menu options ranging from traditional Pakistani to international cuisine.",
              },
              {
                q: "Can we customize decorations?",
                a: "We work with our design team to create customized décor themes that match your vision and preferences.",
              },
              {
                q: "What is the cancellation policy?",
                a: "We require 30 days prior notice for cancellations. Deposits are refundable with cancellation charges as per our booking terms.",
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-background p-6 rounded-lg border border-border">
                <h3 className="font-bold text-primary mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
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
