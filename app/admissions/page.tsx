import Link from 'next/link'
import { Phone, Mail, MapPin, CheckCircle, Clock, Users, ArrowRight, CalendarCheck, CreditCard, AlertCircle } from 'lucide-react'
import { SubpageHero } from '@/components/ui/subpage-hero'

export const metadata = {
  title: 'Admissions',
  description:
    'Admission process, batch timings, fee information and demo class details for Deepak Sinha English Classes, Kapashera, New Delhi.',
}

const steps = [
  {
    num: '01',
    title: 'Contact Us or Walk In',
    desc: 'Call us on 9654026602 / 7982354228 or visit the institute between 7 AM and 9 PM on any weekday (Mon-Fri).',
  },
  {
    num: '02',
    title: 'Attend a Free Demo Class',
    desc: 'Sit in a live session and experience the teaching style, class environment and course structure at no cost.',
  },
  {
    num: '03',
    title: 'Choose Your Course & Batch',
    desc: 'After the demo, Deepak Sir will guide you to the right course. Pick a batch time that suits your daily schedule.',
  },
  {
    num: '04',
    title: 'Complete Enrolment',
    desc: 'Fill in the admission form, pay the course fee and get started. Welcome to the class.',
  },
]

const batches = [
  { time: '7:00 AM - 8:00 AM', label: 'Early Morning Batch', suitable: 'Working professionals' },
  { time: '8:00 AM - 9:00 AM', label: 'Morning Batch', suitable: 'School/college students' },
  { time: '9:00 AM - 10:00 AM', label: 'Mid-Morning Batch', suitable: 'Homemakers, flexible schedules' },
  { time: '10:00 AM - 11:00 AM', label: 'Forenoon Batch', suitable: 'Job seekers, students' },
  { time: '4:00 PM - 5:00 PM', label: 'Afternoon Batch', suitable: 'School students' },
  { time: '5:00 PM - 6:00 PM', label: 'Evening Batch 1', suitable: 'College students, part-timers' },
  { time: '6:00 PM - 7:00 PM', label: 'Evening Batch 2', suitable: 'Working professionals' },
  { time: '7:00 PM - 8:00 PM', label: 'Late Evening Batch', suitable: 'Late shift workers' },
  { time: '8:00 PM - 9:00 PM', label: 'Night Batch', suitable: 'Any flexible adult learner' },
]

const paymentModes = [
  'Cash payment at the institute',
  'UPI / PhonePe / Google Pay',
  'NEFT / Bank transfer on request',
  'Course fee to be confirmed at admission',
]

const requirements = [
  'Minimum age: 13 years',
  'No prior qualification required for most courses',
  'Basic literacy in English assumed for advanced courses',
  'Bring a notebook and pen to your demo class',
  'Demo class is free, no payment needed',
]

const securityNote = `This website currently uses a demo student dashboard. Before going live with real student data,
ensure the following security measures are in place: HTTPS, strong password hashing (e.g. bcrypt),
server-side authentication, role-based access control, input validation, rate limiting,
secure session cookies, CSRF protection, regular database backups and admin 2FA.
Do not store or display student data publicly. Collect photo and testimonial consent in writing.`

export default function AdmissionsPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Admissions"
        title="Start With a Free Demo Class"
        description="Admission is open throughout the year. Visit the institute, experience a live class, choose your course and join the batch timing that fits your day."
        stats={[
          { value: 'Free', label: 'Demo class before enrolment' },
          { value: '7 AM', label: 'Morning batches start' },
          { value: '9 PM', label: 'Evening batches end' },
        ]}
        actions={[
          { label: 'Call 9654026602', href: 'tel:9654026602' },
          { label: 'Browse Courses', href: '/courses', variant: 'outline' },
        ]}
      />
      {/* Page header */}
      <section className="hidden py-16 md:py-20" style={{ backgroundColor: '#0B1F4B' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Admissions</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 text-pretty">
            Join Deepak Sinha English Classes
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            Admission is open throughout the year. Start with a free demo class with no commitment needed. Available Monday to Friday, 7 AM to 9 PM.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="tel:9654026602"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg transition-all hover:brightness-110"
              style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
            >
              <Phone size={16} aria-hidden="true" /> Call 9654026602
            </a>
            <a
              href="mailto:dsorwell0211@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg border transition-all hover:bg-white/10 text-white"
              style={{ borderColor: 'rgba(255,255,255,0.3)' }}
            >
              <Mail size={16} aria-hidden="true" /> Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="section-py subpage-section bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>How to Join</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-pretty" style={{ color: '#0B1F4B' }}>
              4 Simple Steps to Enrol
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ num, title, desc }, index) => (
              <div key={num} className={`soft-reveal glass-panel relative flex flex-col gap-4 rounded-xl border border-border p-6 shadow-[0_14px_38px_rgba(11,31,75,0.06)] ${index === 1 ? 'soft-delay-1' : index > 1 ? 'soft-delay-2' : ''}`}>
                <span className="font-heading font-bold text-5xl leading-none" style={{ color: 'rgba(201,168,76,0.25)' }}>
                  {num}
                </span>
                <h3 className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo class info */}
      <section className="section-py subpage-section" style={{ backgroundColor: '#F5F3EE' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Free Demo Class</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-5 text-pretty" style={{ color: '#0B1F4B' }}>
                Try Before You Enrol
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A free demo class is available for every prospective student. You sit in a live session, observe the teaching method, interact with the instructor and get a feel for the pace, structure and content of the course, completely free of charge.
              </p>
              <ul className="flex flex-col gap-3 mb-8">
                {[
                  'No payment required for the demo class',
                  'Experience live teaching before committing',
                  'Get guidance on which course suits you best',
                  'Walk in any weekday between 7 AM and 9 PM',
                  'Available for students aged 13 and above',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle size={15} className="shrink-0 mt-0.5" style={{ color: '#2D7A4F' }} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:9654026602"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-all hover:brightness-110"
                  style={{ backgroundColor: '#0B1F4B', color: '#ffffff' }}
                >
                  <Phone size={14} aria-hidden="true" /> 9654026602
                </a>
                <a
                  href="tel:7982354228"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border transition-all hover:bg-black/5"
                  style={{ borderColor: '#0B1F4B', color: '#0B1F4B' }}
                >
                  7982354228
                </a>
              </div>
            </div>
            <div className="soft-reveal glass-panel overflow-hidden rounded-2xl border border-border shadow-[0_18px_54px_rgba(11,31,75,0.08)]">
              <div className="p-6" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-3 mb-1">
                  <CalendarCheck size={20} style={{ color: '#C9A84C' }} aria-hidden="true" />
                  <h3 className="font-semibold text-base" style={{ color: '#0B1F4B' }}>Admission Requirements</h3>
                </div>
              </div>
              <div className="p-6">
                <ul className="flex flex-col gap-3">
                  {requirements.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="shrink-0 mt-0.5" style={{ color: '#C9A84C' }} aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6" style={{ borderTop: '1px solid var(--border)', backgroundColor: 'rgba(201,168,76,0.06)' }}>
                <div className="flex items-start gap-3">
                  <CreditCard size={16} className="shrink-0 mt-0.5" style={{ color: '#C9A84C' }} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-sm mb-2" style={{ color: '#0B1F4B' }}>Payment Modes</p>
                    <ul className="flex flex-col gap-1.5">
                      {paymentModes.map((p) => (
                        <li key={p} className="text-xs text-muted-foreground">{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Batch Timings */}
      <section className="section-py subpage-section bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Batch Timings</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-pretty" style={{ color: '#0B1F4B' }}>
              Flexible Batches Across the Day
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Classes run Monday to Friday. Multiple batch slots ensure that school students, college goers and working professionals can all find a convenient time.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {batches.map(({ time, label, suitable }, index) => (
              <div key={time} className={`soft-reveal glass-panel flex items-center gap-4 rounded-xl border border-border p-4 ${index % 3 === 1 ? 'soft-delay-1' : index % 3 === 2 ? 'soft-delay-2' : ''}`}>
                <div
                  className="size-10 flex items-center justify-center rounded-lg shrink-0"
                  style={{ backgroundColor: 'rgba(11,31,75,0.08)' }}
                >
                  <Clock size={18} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>{time}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#2D7A4F' }}>{suitable}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Exact batch availability depends on current occupancy. Contact us to confirm your preferred slot.
          </p>
        </div>
      </section>

      {/* Location */}
      <section className="section-py subpage-section" style={{ backgroundColor: '#F5F3EE' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Find Us</p>
              <h2 className="font-heading text-3xl font-bold mb-5 text-pretty" style={{ color: '#0B1F4B' }}>How to Reach Us</h2>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="size-10 flex items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: 'rgba(11,31,75,0.08)' }}>
                    <MapPin size={18} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: '#0B1F4B' }}>Address</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      2nd Floor, Jag Shanti Hospital Building,<br />
                      Near Prachin Shiv Mandir,<br />
                      Opposite Fun &amp; Food Village,<br />
                      Kapashera, New Delhi - 110037
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="size-10 flex items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: 'rgba(11,31,75,0.08)' }}>
                    <Phone size={18} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: '#0B1F4B' }}>Phone</p>
                    <a href="tel:9654026602" className="block text-sm font-medium hover:underline" style={{ color: '#0B1F4B' }}>9654026602</a>
                    <a href="tel:7982354228" className="block text-sm font-medium hover:underline" style={{ color: '#0B1F4B' }}>7982354228</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="size-10 flex items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: 'rgba(11,31,75,0.08)' }}>
                    <Mail size={18} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: '#0B1F4B' }}>Email</p>
                    <a href="mailto:dsorwell0211@gmail.com" className="text-sm font-medium hover:underline" style={{ color: '#0B1F4B' }}>dsorwell0211@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="size-10 flex items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: 'rgba(11,31,75,0.08)' }}>
                    <Users size={18} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: '#0B1F4B' }}>Working Days</p>
                    <p className="text-sm text-muted-foreground">Monday to Friday &nbsp;|&nbsp; 7:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-border" style={{ aspectRatio: '4/3' }}>
              <iframe
                title="Deepak Sinha English Classes location on map"
                src="https://maps.google.com/maps?q=Kapashera,+New+Delhi+110037&t=m&z=14&output=embed&iwloc=near"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, width: '100%', height: '100%', minHeight: 320 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Security Notice */}
      <section className="py-8 bg-background">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div
            className="flex items-start gap-3 p-4 rounded-xl border text-xs text-muted-foreground leading-relaxed"
            style={{ borderColor: 'rgba(201,168,76,0.3)', backgroundColor: 'rgba(201,168,76,0.05)' }}
            role="note"
            aria-label="Security recommendation note"
          >
            <AlertCircle size={16} className="shrink-0 mt-0.5" style={{ color: '#C9A84C' }} aria-hidden="true" />
            <p><strong style={{ color: '#0B1F4B' }}>Developer Note: Security Recommendations:</strong> {securityNote}</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16" style={{ backgroundColor: '#0B1F4B' }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">Ready to Take the First Step?</h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Call us or walk in any weekday. Your first class is free.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:9654026602"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-lg transition-all hover:brightness-110"
              style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
            >
              <Phone size={16} aria-hidden="true" /> Call Now
            </a>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-lg border transition-all hover:bg-white/10 text-white"
              style={{ borderColor: 'rgba(255,255,255,0.3)' }}
            >
              Browse Courses <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
