'use client'

import * as React from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  BookOpen,
  Briefcase,
  GraduationCap,
  MessageCircle,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react'

type AudienceProfile = {
  title: string
  description: string
  outcome: string
  icon: LucideIcon
}

const audiences: AudienceProfile[] = [
  {
    title: 'School Students',
    description: 'Classes 9-12 academic grammar and exam writing skills.',
    outcome: 'Exam-ready writing',
    icon: GraduationCap,
  },
  {
    title: 'College Students',
    description: 'Fluent communication, group discussions and presentations.',
    outcome: 'Campus confidence',
    icon: Users,
  },
  {
    title: 'Job Seekers',
    description: 'Interview preparation, HR questions and workplace English.',
    outcome: 'Interview practice',
    icon: Briefcase,
  },
  {
    title: 'Working Professionals',
    description: 'Email writing, phone conversations and meeting language.',
    outcome: 'Workplace English',
    icon: Target,
  },
  {
    title: 'Exam Aspirants',
    description: 'SSC, banking and government exam competitive English.',
    outcome: 'Accuracy training',
    icon: BookOpen,
  },
  {
    title: 'Anyone 13+',
    description: 'Daily conversation, vocabulary and confidence building.',
    outcome: 'Daily fluency',
    icon: MessageCircle,
  },
]

function AnimatedTextCycle({
  words,
  interval = 2400,
}: {
  words: string[]
  interval?: number
}) {
  const reduceMotion = useReducedMotion()
  const [currentIndex, setCurrentIndex] = React.useState(0)

  React.useEffect(() => {
    if (reduceMotion || words.length <= 1) {
      return
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % words.length)
    }, interval)

    return () => window.clearInterval(timer)
  }, [interval, reduceMotion, words.length])

  if (reduceMotion) {
    return <span className="text-[#C9A84C]">You</span>
  }

  return (
    <span className="relative inline-flex min-w-[10ch] align-baseline text-[#C9A84C]" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[currentIndex]}
          initial={{ y: -14, opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: 14, opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          className="inline-block whitespace-nowrap"
        >
          {words[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function AudienceCard({
  audience,
  index,
}: {
  audience: AudienceProfile
  index: number
}) {
  const reduceMotion = useReducedMotion()
  const Icon = audience.icon

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: reduceMotion ? 0 : index * 0.05, duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className="group relative overflow-hidden rounded-xl border border-white/12 bg-white/[0.07] p-3.5 shadow-[0_18px_38px_rgba(0,0,0,0.16)]"
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex size-11 items-center justify-center rounded-lg bg-[#C9A84C] text-[#0B1F4B]">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <span className="rounded-full border border-[#C9A84C]/25 bg-[#C9A84C]/10 px-3 py-1 text-xs font-semibold text-[#F1D26F]">
          {audience.outcome}
        </span>
      </div>

      <h3 className="font-heading text-lg font-bold leading-snug text-white">{audience.title}</h3>
      <p className="mt-1.5 text-sm leading-snug text-white/70">{audience.description}</p>
    </motion.article>
  )
}

export function InstituteForYou() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="homepage-panel relative overflow-hidden bg-[#0B1F4B] text-white">
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 18% 16%, rgba(201,168,76,0.24), transparent 28%), radial-gradient(circle at 82% 18%, rgba(255,255,255,0.08), transparent 34%), linear-gradient(180deg, #0B1F4B 0%, #071739 100%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto max-w-6xl text-center"
        >
          <p className="mx-auto mb-4 max-w-max rounded-full border border-[#C9A84C]/35 bg-[#C9A84C]/10 px-3 py-1 text-xs font-semibold text-[#C9A84C]">
            Personalised paths
          </p>
          <h2 className="font-heading text-4xl font-bold leading-tight text-pretty md:text-5xl lg:whitespace-nowrap lg:text-[3.15rem] xl:text-6xl">
            This Institute Is For <AnimatedTextCycle words={['You', 'Students', 'Professionals', 'Aspirants', 'Everyone']} />
          </h2>
          <p className="mx-auto mt-3 max-w-5xl text-base leading-relaxed text-white/72 md:text-lg lg:whitespace-nowrap">
            No matter where you are in this English learning journey, we have the perfect program designed for you.
          </p>
          <Link
            href="/courses"
            className="taste-action mt-5 inline-flex items-center justify-center rounded-lg bg-[#C9A84C] px-6 py-3 text-sm font-semibold text-[#0B1F4B] shadow-[0_14px_30px_rgba(201,168,76,0.22)] focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
          >
            View Courses
          </Link>
        </motion.div>

        <div className="mx-auto mt-7 grid max-w-6xl gap-3.5 sm:grid-cols-2 md:grid-cols-3">
          {audiences.map((audience, index) => (
            <AudienceCard key={audience.title} audience={audience} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
