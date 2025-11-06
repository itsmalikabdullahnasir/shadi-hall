"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { useState } from "react"
import { Calendar, Users, Clock } from "lucide-react"

export default function BookingPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    hallType: "",
    eventType: "",
    specialRequests: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Book Your Venue</h1>
          <p className="text-lg text-muted-foreground">
            Reserve your perfect wedding hall and start planning your special day
          </p>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="inline-block p-4 bg-secondary/20 rounded-full mb-4">
                <Calendar className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-primary mb-2">Select Date</h3>
              <p className="text-sm text-muted-foreground">Choose your preferred date</p>
            </div>
            <div className="text-center">
              <div className="inline-block p-4 bg-accent/20 rounded-full mb-4">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-primary mb-2">Guest Count</h3>
              <p className="text-sm text-muted-foreground">Tell us how many guests</p>
            </div>
            <div className="text-center">
              <div className="inline-block p-4 bg-primary/20 rounded-full mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-primary mb-2">Time Slot</h3>
              <p className="text-sm text-muted-foreground">Pick your preferred time</p>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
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
                    <label className="block text-sm font-semibold text-primary mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                      placeholder="+92 300 1234567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Event Type *</label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                    >
                      <option value="">Select event type</option>
                      <option value="wedding">Wedding Reception</option>
                      <option value="mehendi">Mehendi</option>
                      <option value="baraat">Baraat</option>
                      <option value="walima">Walima</option>
                      <option value="engagement">Engagement</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Event Details */}
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Event Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Time Slot *</label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                    >
                      <option value="">Select time</option>
                      <option value="morning">10:00 AM - 2:00 PM</option>
                      <option value="afternoon">2:00 PM - 6:00 PM</option>
                      <option value="evening">6:00 PM - 10:00 PM</option>
                      <option value="night">10:00 PM - 2:00 AM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Number of Guests *</label>
                    <input
                      type="number"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      min="50"
                      max="2000"
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                      placeholder="e.g., 300"
                    />
                  </div>
                </div>
              </div>

              {/* Hall Selection */}
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Hall Preference</h3>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Select Hall *</label>
                  <select
                    name="hallType"
                    value={formData.hallType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                  >
                    <option value="">Choose a hall</option>
                    <option value="grand">Grand Ballroom - 1200+ Guests</option>
                    <option value="mehendi">Royal Mehendi Hall - 600+ Guests</option>
                    <option value="banquet">Premium Banquet - 800+ Guests</option>
                    <option value="garden">Intimate Garden Venue - 300+ Guests</option>
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Special Requests</h3>
                <label className="block text-sm font-semibold text-primary mb-2">Any specific requirements?</label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary h-32"
                  placeholder="Let us know about any special arrangements you'd like..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
              >
                Submit Booking Request
              </button>
            </form>

            {submitted && (
              <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-lg">
                <p className="text-green-800 font-semibold">
                  ✓ Booking request submitted! Our team will contact you soon.
                </p>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="mt-8 p-6 bg-muted rounded-lg">
            <h3 className="font-bold text-primary mb-4">Booking Information</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>✓ Advance booking with flexible payment plans available</li>
              <li>✓ We'll contact you within 24 hours to confirm availability</li>
              <li>✓ Customized packages based on your requirements</li>
              <li>✓ WhatsApp and email confirmation provided</li>
              <li>✓ Cancellation policy: 30 days prior notice required</li>
            </ul>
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
