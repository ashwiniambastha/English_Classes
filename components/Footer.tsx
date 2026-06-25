import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, BookOpen } from 'lucide-react'

const courseLinks = [
  { label: 'Spoken English Programme', href: '/courses#spoken-english' },
  { label: 'Rapid Spoken English', href: '/courses#rapid-spoken' },
  { label: 'Language Building', href: '/courses#language-building' },
  { label: 'Interview Preparation', href: '/courses#interview-prep' },
  { label: 'Academic English Grammar', href: '/courses#academic-grammar' },
  { label: 'Competitive English', href: '/courses#competitive' },
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'All Courses', href: '/courses' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
  { label: 'Student Login', href: '/login' },
]

export function Footer() {
  return (
    <footer style={{ backgroundColor: 'oklch(0.16 0.07 264)', color: 'oklch(0.85 0.02 264)' }}>
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <Image
              src="/deepak-sinha-logo.jpeg"
              alt="Deepak Sinha English Classes logo"
              width={52}
              height={52}
              className="size-12 rounded-full object-cover ring-2 ring-gold/70 shadow-sm"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-white font-heading font-bold text-sm leading-none">Deepak Sinha</span>
              <span className="text-xs leading-none" style={{ color: 'oklch(0.73 0.12 86)' }}>English Classes</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed opacity-80 mb-5">
            Structured classroom training in grammar, spoken English, pronunciation, writing and interview readiness. Estd. 2009.
          </p>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: 'oklch(0.73 0.12 86)' }} />
              <span className="opacity-80 leading-relaxed text-xs">2nd Floor, Jag Shanti Hospital Building, Near Prachin Shiv Mandir, Kapashera, New Delhi - 110037</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="shrink-0" style={{ color: 'oklch(0.73 0.12 86)' }} />
              <div className="flex flex-col gap-0.5 text-xs opacity-80">
                <a href="tel:9654026602" className="hover:text-white transition-colors">9654026602</a>
                <a href="tel:7982354228" className="hover:text-white transition-colors">7982354228</a>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} className="shrink-0" style={{ color: 'oklch(0.73 0.12 86)' }} />
              <a href="mailto:dsorwell0211@gmail.com" className="text-xs opacity-80 hover:text-white transition-colors">dsorwell0211@gmail.com</a>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="shrink-0" style={{ color: 'oklch(0.73 0.12 86)' }} />
              <span className="text-xs opacity-80">Mon - Fri &nbsp;|&nbsp; 7:00 AM - 9:00 PM</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide" style={{ color: 'oklch(0.73 0.12 86)' }}>Quick Links</h3>
          <ul className="flex flex-col gap-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm opacity-75 hover:opacity-100 hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide" style={{ color: 'oklch(0.73 0.12 86)' }}>Our Courses</h3>
          <ul className="flex flex-col gap-2">
            {courseLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm opacity-75 hover:opacity-100 hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Demo CTA */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide" style={{ color: 'oklch(0.73 0.12 86)' }}>Start Learning</h3>
          <p className="text-sm opacity-80 leading-relaxed mb-5">
            Attend a free demo class before enrolling. No commitment required. Available for students aged 13 and above.
          </p>
          <Link
            href="/admissions"
            className="taste-action inline-flex items-center justify-center w-full py-2.5 text-sm font-semibold rounded focus-visible:ring-2 focus-visible:ring-gold/70"
            style={{ backgroundColor: 'oklch(0.73 0.12 86)', color: 'oklch(0.16 0.07 264)' }}
          >
            Book Free Demo Class
          </Link>
          <Link
            href="/login"
            className="taste-action mt-3 inline-flex items-center justify-center gap-2 w-full py-2.5 text-sm font-medium rounded border focus-visible:ring-2 focus-visible:ring-gold/60"
            style={{ borderColor: 'oklch(0.73 0.12 86 / 0.4)', color: 'oklch(0.73 0.12 86)' }}
          >
            <BookOpen size={14} />
            Student Login
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: 'oklch(0.28 0.08 264)' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} Deepak Sinha English Classes. All rights reserved.</p>
          <p>Established 2009 &nbsp;|&nbsp; Kapashera, New Delhi - 110037</p>
        </div>
      </div>
    </footer>
  )
}
