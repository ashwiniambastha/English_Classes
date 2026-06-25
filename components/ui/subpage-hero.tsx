'use client'

import * as React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type HeroAction = {
  label: string
  href: string
  variant?: 'gold' | 'outline'
}

type SubpageHeroProps = {
  eyebrow: string
  title: string
  description: string
  stats?: { value: string; label: string }[]
  actions?: HeroAction[]
}

export function SubpageHero({
  eyebrow,
  title,
  description,
  stats = [],
  actions = [],
}: SubpageHeroProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-[#0B1F4B] py-16 text-white md:py-20 lg:py-24">
      <motion.div
        className="absolute -left-24 top-8 size-72 rounded-full bg-[#C9A84C]/22 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, 18, 0], y: [0, -14, 0], opacity: [0.55, 0.82, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute right-0 top-0 size-96 rounded-full bg-white/10 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, -22, 0], y: [0, 18, 0], opacity: [0.32, 0.58, 0.32] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,75,0.92),rgba(5,11,29,0.98))]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: reduceMotion ? 0 : 0.46, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-4xl"
        >
          <p className="mb-4 max-w-max rounded-full border border-[#C9A84C]/35 bg-[#C9A84C]/10 px-3 py-1 text-xs font-semibold text-[#C9A84C]">
            {eyebrow}
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight text-pretty md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/72 md:text-lg">
            {description}
          </p>

          {actions.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className={
                    action.variant === 'outline'
                      ? 'taste-action inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white'
                      : 'taste-action inline-flex items-center justify-center rounded-lg bg-[#C9A84C] px-6 py-3 text-sm font-semibold text-[#0B1F4B] shadow-[0_14px_30px_rgba(201,168,76,0.22)]'
                  }
                >
                  {action.label}
                </a>
              ))}
            </div>
          )}
        </motion.div>

        {stats.length > 0 && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.12, duration: reduceMotion ? 0 : 0.42, ease: [0.23, 1, 0.32, 1] }}
            className="mt-10 grid gap-3 sm:grid-cols-3 lg:max-w-3xl"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/12 bg-white/[0.07] p-4 backdrop-blur">
                <p className="font-heading text-2xl font-bold text-[#C9A84C]">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-white/62">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
