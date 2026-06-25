'use client'

import { useEffect } from 'react'

const REVEAL_SELECTOR = 'main section, main > div > div'

export function SectionRevealObserver() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR))

    if (targets.length === 0) {
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    targets.forEach((target, index) => {
      target.classList.add('section-blur-reveal')
      target.style.setProperty('--section-reveal-delay', `${Math.min(index * 40, 160)}ms`)

      if (prefersReducedMotion) {
        target.classList.add('section-blur-visible')
      }
    })

    if (prefersReducedMotion) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          entry.target.classList.add('section-blur-visible')
          observer.unobserve(entry.target)
        })
      },
      {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1,
      },
    )

    targets.forEach((target) => observer.observe(target))

    return () => observer.disconnect()
  }, [])

  return null
}
