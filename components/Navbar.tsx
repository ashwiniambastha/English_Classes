'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:flex bg-navy-dark text-white/80 text-xs py-2 px-4 items-center justify-between" style={{ backgroundColor: 'oklch(0.16 0.07 264)' }}>
        <span>Mon - Fri &nbsp;|&nbsp; 7:00 AM - 9:00 PM &nbsp;|&nbsp; Kapashera, New Delhi</span>
        <div className="flex items-center gap-4">
          <a href="tel:9654026602" className="flex items-center gap-1 hover:text-gold transition-colors" style={{ color: 'inherit' }}>
            <Phone size={11} />
            9654026602
          </a>
          <span style={{ color: 'oklch(0.73 0.12 86)' }}>|</span>
          <a href="tel:7982354228" className="flex items-center gap-1 hover:text-gold transition-colors" style={{ color: 'inherit' }}>
            7982354228
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={cn(
          'sticky top-0 z-50 transition-shadow duration-200 ease-out',
          scrolled ? 'shadow-lg' : ''
        )}
        style={{ backgroundColor: 'oklch(0.21 0.08 264)' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" aria-label="Deepak Sinha English Classes - Home">
              <Image
                src="/deepak-sinha-logo.jpeg"
                alt="Deepak Sinha English Classes logo"
                width={48}
                height={48}
                className="size-11 rounded-full object-cover ring-2 ring-gold/70 shadow-sm"
                priority
              />
              <div className="flex flex-col leading-tight">
                <span className="text-white font-heading font-bold text-sm md:text-base leading-none">Deepak Sinha</span>
                <span className="text-xs leading-none" style={{ color: 'oklch(0.73 0.12 86)' }}>English Classes</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-2 text-sm font-medium rounded transition-colors duration-200',
                    pathname === link.href
                      ? 'text-gold'
                      : 'text-white/80 hover:text-white'
                  )}
                  style={pathname === link.href ? { color: 'oklch(0.73 0.12 86)' } : {}}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="hidden md:flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded border transition-colors duration-200"
                style={{ borderColor: 'oklch(0.73 0.12 86 / 0.5)', color: 'oklch(0.73 0.12 86)' }}
              >
                <BookOpen size={14} />
                Student Login
              </Link>
              <Link
                href="/admissions"
                className="taste-action hidden md:inline-flex items-center justify-center whitespace-nowrap text-sm font-semibold px-4 py-2 rounded focus-visible:ring-2 focus-visible:ring-gold/70"
                style={{ backgroundColor: 'oklch(0.73 0.12 86)', color: 'oklch(0.16 0.07 264)' }}
              >
                Book Demo Class
              </Link>
              <button
                className="taste-action icon-action lg:hidden text-white p-1.5 rounded focus-visible:ring-2 focus-visible:ring-gold/70"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="motion-menu lg:hidden border-t"
            style={{ backgroundColor: 'oklch(0.18 0.08 264)', borderColor: 'oklch(0.28 0.08 264)' }}
          >
            <nav className="flex flex-col px-4 py-4 gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-2.5 text-sm font-medium rounded transition-colors duration-200',
                    pathname === link.href
                      ? 'text-gold font-semibold'
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                  )}
                  style={pathname === link.href ? { color: 'oklch(0.73 0.12 86)' } : {}}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 flex flex-col gap-2" style={{ borderTop: '1px solid oklch(0.28 0.08 264)' }}>
                <Link
                  href="/login"
                  className="flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded border"
                  style={{ borderColor: 'oklch(0.73 0.12 86 / 0.5)', color: 'oklch(0.73 0.12 86)' }}
                >
                  <BookOpen size={14} />
                  Student Login
                </Link>
                <Link
                  href="/admissions"
                  className="flex items-center justify-center py-2.5 text-sm font-semibold rounded"
                  style={{ backgroundColor: 'oklch(0.73 0.12 86)', color: 'oklch(0.16 0.07 264)' }}
                >
                  Book Demo Class
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
