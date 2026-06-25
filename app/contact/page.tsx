'use client'

import React, { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import { SubpageHero } from '@/components/ui/subpage-hero'

type ContactLine = { text: string; href?: string }

const contactDetails: { icon: React.ElementType; label: string; lines: ContactLine[] }[] = [
  {
    icon: Phone,
    label: 'Phone',
    lines: [
      { text: '9654026602', href: 'tel:9654026602' },
      { text: '7982354228', href: 'tel:7982354228' },
    ],
  },
  {
    icon: Mail,
    label: 'Email',
    lines: [{ text: 'dsorwell0211@gmail.com', href: 'mailto:dsorwell0211@gmail.com' }],
  },
  {
    icon: MapPin,
    label: 'Address',
    lines: [
      { text: '2nd Floor, Jag Shanti Hospital Building,' },
      { text: 'Near Prachin Shiv Mandir,' },
      { text: 'Opposite Fun & Food Village,' },
      { text: 'Kapashera, New Delhi - 110037' },
    ],
  },
  {
    icon: Clock,
    label: 'Working Hours',
    lines: [
      { text: 'Monday - Friday' },
      { text: '7:00 AM - 9:00 PM' },
    ],
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit phone number.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.'
    if (!form.message.trim()) e.message = 'Please write a brief message.'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    // In production: POST to a secure API route with rate limiting and CSRF protection.
    setSubmitted(true)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((prev) => { const n = { ...prev }; delete n[e.target.name]; return n })
  }

  return (
    <>
      <SubpageHero
        eyebrow="Contact"
        title="Get in Touch With the Institute"
        description="Have a question about courses, batches or admissions? Call, email, WhatsApp or send a message and we will guide you to the right next step."
        stats={[
          { value: '2', label: 'Phone numbers' },
          { value: '7 AM', label: 'Opening time' },
          { value: '9 PM', label: 'Closing time' },
        ]}
        actions={[
          { label: 'Call 9654026602', href: 'tel:9654026602' },
          { label: 'Book Demo Class', href: '/admissions', variant: 'outline' },
        ]}
      />

      {/* Main contact section */}
      <section className="section-py subpage-section bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="soft-reveal lg:col-span-2 flex flex-col gap-8">
              <div>
                <h2 className="font-heading text-2xl font-bold mb-6" style={{ color: '#0B1F4B' }}>Contact Information</h2>
                <div className="flex flex-col gap-6">
                  {contactDetails.map(({ icon: Icon, label, lines }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div
                        className="size-10 flex items-center justify-center rounded-lg shrink-0"
                        style={{ backgroundColor: 'rgba(11,31,75,0.08)' }}
                      >
                        <Icon size={18} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#C9A84C' }}>{label}</p>
                        {lines.map((l, i) =>
                          l.href ? (
                            <a key={i} href={l.href} className="block text-sm font-medium hover:underline" style={{ color: '#0B1F4B' }}>
                              {l.text}
                            </a>
                          ) : (
                            <p key={i} className="text-sm text-muted-foreground leading-relaxed">{l.text}</p>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="flex flex-col gap-3">
                <a
                  href="tel:9654026602"
                  className="flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-lg transition-all hover:brightness-110"
                  style={{ backgroundColor: '#0B1F4B', color: '#ffffff' }}
                >
                  <Phone size={15} aria-hidden="true" /> Call 9654026602
                </a>
                <a
                  href="https://wa.me/919654026602"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-lg border transition-all hover:bg-black/5"
                  style={{ borderColor: '#0B1F4B', color: '#0B1F4B' }}
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-2xl border border-border bg-card h-full gap-4">
                  <div
                    className="size-16 flex items-center justify-center rounded-full mb-2"
                    style={{ backgroundColor: 'rgba(45,122,79,0.1)' }}
                  >
                    <CheckCircle size={32} style={{ color: '#2D7A4F' }} aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold" style={{ color: '#0B1F4B' }}>Message Sent!</h3>
                  <p className="text-muted-foreground max-w-sm leading-relaxed text-sm">
                    Thank you for reaching out. We will get back to you shortly. You can also call us directly at 9654026602.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', course: '', message: '' }) }}
                    className="mt-2 text-sm font-medium underline underline-offset-2"
                    style={{ color: '#0B1F4B' }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="soft-reveal soft-delay-1 glass-panel overflow-hidden rounded-2xl border border-border shadow-[0_18px_54px_rgba(11,31,75,0.08)]">
                  <div className="px-6 py-5 border-b border-border">
                    <h2 className="font-semibold text-base" style={{ color: '#0B1F4B' }}>Send Us a Message</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">We typically respond within one working day.</p>
                  </div>
                  <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5" noValidate aria-label="Contact form">
                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-sm font-medium" style={{ color: '#0B1F4B' }}>
                          Full Name <span aria-hidden="true" style={{ color: '#C9A84C' }}>*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          autoComplete="name"
                          aria-required="true"
                          aria-describedby={errors.name ? 'name-err' : undefined}
                          aria-invalid={!!errors.name}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none transition-colors focus:ring-2"
                          style={{
                            borderColor: errors.name ? '#dc2626' : 'var(--border)',
                            backgroundColor: 'var(--background)',
                            color: 'var(--foreground)',
                          }}
                        />
                        {errors.name && <p id="name-err" className="text-xs text-red-600" role="alert">{errors.name}</p>}
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="phone" className="text-sm font-medium" style={{ color: '#0B1F4B' }}>
                          Phone Number <span aria-hidden="true" style={{ color: '#C9A84C' }}>*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                          aria-required="true"
                          aria-describedby={errors.phone ? 'phone-err' : undefined}
                          aria-invalid={!!errors.phone}
                          placeholder="10-digit mobile number"
                          maxLength={10}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none transition-colors focus:ring-2"
                          style={{
                            borderColor: errors.phone ? '#dc2626' : 'var(--border)',
                            backgroundColor: 'var(--background)',
                            color: 'var(--foreground)',
                          }}
                        />
                        {errors.phone && <p id="phone-err" className="text-xs text-red-600" role="alert">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-sm font-medium" style={{ color: '#0B1F4B' }}>
                        Email <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                        aria-describedby={errors.email ? 'email-err' : undefined}
                        aria-invalid={!!errors.email}
                        placeholder="your@email.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none transition-colors focus:ring-2"
                        style={{
                          borderColor: errors.email ? '#dc2626' : 'var(--border)',
                          backgroundColor: 'var(--background)',
                          color: 'var(--foreground)',
                        }}
                      />
                      {errors.email && <p id="email-err" className="text-xs text-red-600" role="alert">{errors.email}</p>}
                    </div>

                    {/* Course interest */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="course" className="text-sm font-medium" style={{ color: '#0B1F4B' }}>
                        Course Interested In
                      </label>
                      <select
                        id="course"
                        name="course"
                        value={form.course}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none transition-colors focus:ring-2 appearance-none"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--background)',
                          color: form.course ? 'var(--foreground)' : 'var(--muted-foreground)',
                        }}
                      >
                        <option value="">Select a course (optional)</option>
                        <option>Popular Spoken English Programme</option>
                        <option>Rapid Spoken English Programme</option>
                        <option>Language Building Programme</option>
                        <option>Interview Preparation</option>
                        <option>Academic English Grammar</option>
                        <option>Competitive English Grammar</option>
                        <option>Personality Development Programme</option>
                        <option>Active Speaking</option>
                        <option>Job-Oriented English Programme</option>
                        <option>Not sure - need guidance</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-sm font-medium" style={{ color: '#0B1F4B' }}>
                        Message <span aria-hidden="true" style={{ color: '#C9A84C' }}>*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        aria-required="true"
                        aria-describedby={errors.message ? 'message-err' : undefined}
                        aria-invalid={!!errors.message}
                        placeholder="Tell us about your learning goals or any questions..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none transition-colors focus:ring-2 resize-none"
                        style={{
                          borderColor: errors.message ? '#dc2626' : 'var(--border)',
                          backgroundColor: 'var(--background)',
                          color: 'var(--foreground)',
                        }}
                      />
                      {errors.message && <p id="message-err" className="text-xs text-red-600" role="alert">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-lg transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      style={{ backgroundColor: '#0B1F4B', color: '#ffffff' }}
                    >
                      <Send size={15} aria-hidden="true" /> Send Message
                    </button>

                    <p className="text-xs text-muted-foreground text-center">
                      Your information is only used to respond to your enquiry and is never shared with third parties.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="section-py subpage-section" style={{ backgroundColor: '#F5F3EE' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Location</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-pretty" style={{ color: '#0B1F4B' }}>
              Find Us in Kapashera
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              2nd Floor, Jag Shanti Hospital Building, Near Prachin Shiv Mandir, Opposite Fun &amp; Food Village, Kapashera, New Delhi - 110037
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border" style={{ height: 420 }}>
            <iframe
              title="Deepak Sinha English Classes map location"
              src="https://maps.google.com/maps?q=Kapashera+New+Delhi+110037&t=m&z=15&output=embed&iwloc=near"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0, width: '100%', height: '100%' }}
            />
          </div>
        </div>
      </section>
    </>
  )
}
