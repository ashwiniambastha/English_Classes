'use client'

import * as React from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, MapPin, Navigation } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export interface JourneyStep {
  id: string
  title: string
  description: string
  details: string[]
}

interface JourneyContextValue {
  currentStep: number
  setCurrentStep: (step: number) => void
  steps: JourneyStep[]
}

const JourneyContext = React.createContext<JourneyContextValue | undefined>(undefined)

function useJourney() {
  const context = React.useContext(JourneyContext)
  if (!context) {
    throw new Error('useJourney must be used within a JourneyProvider')
  }
  return context
}

function JourneyProvider({
  children,
  steps,
  defaultStep = 0,
}: {
  children: React.ReactNode
  steps: JourneyStep[]
  defaultStep?: number
}) {
  const [currentStep, setCurrentStep] = React.useState(defaultStep)

  return <JourneyContext.Provider value={{ currentStep, setCurrentStep, steps }}>{children}</JourneyContext.Provider>
}

function JourneyProgressBar() {
  const { steps, currentStep } = useJourney()
  const progress = ((currentStep + 1) / steps.length) * 100
  const reduceMotion = useReducedMotion()

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-[#0B1F4B]">Admission progress</span>
        <span className="font-medium text-[#0B1F4B]/62">
          {currentStep + 1} of {steps.length}
        </span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#0B1F4B]/12">
        <motion.div
          className="h-full rounded-full bg-[#C9A84C]"
          initial={reduceMotion ? false : { width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        />
      </div>
    </div>
  )
}

function JourneyTimeline() {
  const { steps, currentStep, setCurrentStep } = useJourney()
  const reduceMotion = useReducedMotion()
  const lineProgress = steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0

  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-px bg-[#0B1F4B]/14" aria-hidden="true" />
      <motion.div
        className="absolute left-6 top-0 w-px bg-[#C9A84C]"
        initial={reduceMotion ? false : { height: 0 }}
        animate={{ height: `${lineProgress}%` }}
        transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        aria-hidden="true"
      />

      <div className="space-y-3">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const isUpcoming = index > currentStep

          return (
            <motion.div
              key={step.id}
              initial={reduceMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: reduceMotion ? 0 : index * 0.05, duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="relative flex items-start gap-3.5"
            >
              <button
                type="button"
                onClick={() => setCurrentStep(index)}
                className={cn(
                  'taste-action relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-4 border-[#F5F3EE] focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70',
                  isCompleted && 'bg-[#C9A84C] text-[#0B1F4B] shadow-[0_8px_22px_rgba(201,168,76,0.24)]',
                  isCurrent && 'bg-[#0B1F4B] text-white ring-4 ring-[#C9A84C]/20',
                  isUpcoming && 'bg-white text-[#0B1F4B]/40'
                )}
                aria-label={`Show step ${index + 1}: ${step.title}`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="size-5" aria-hidden="true" />
                ) : isCurrent ? (
                  <Navigation className="size-4" aria-hidden="true" />
                ) : (
                  <Circle className="size-4" aria-hidden="true" />
                )}
              </button>

              <div className="flex-1 pb-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <h3
                    className={cn(
                      'text-base font-bold leading-snug',
                      isCurrent ? 'text-[#0B1F4B]' : 'text-[#0B1F4B]/70',
                      isUpcoming && 'text-[#0B1F4B]/50'
                    )}
                  >
                    {step.title}
                  </h3>
                  {isCurrent && (
                    <span className="rounded-full bg-[#C9A84C]/18 px-3 py-1 text-xs font-semibold text-[#7D641F]">
                      Current focus
                    </span>
                  )}
                </div>
                <p className={cn('text-sm leading-snug', isCurrent ? 'text-[#0B1F4B]/75' : 'text-[#0B1F4B]/55')}>
                  {step.description}
                </p>

                <AnimatePresence initial={false}>
                  {isCurrent && (
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.23, 1, 0.32, 1] }}
                      className="mt-1.5 space-y-1 overflow-hidden"
                    >
                      {step.details.map((detail) => (
                        <div key={detail} className="flex items-start gap-2 text-sm text-[#0B1F4B]/70">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#C9A84C]" aria-hidden="true" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

function JourneyNavigation() {
  const { steps, currentStep, setCurrentStep } = useJourney()

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Button
        type="button"
        onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
        disabled={currentStep === 0}
        variant="outline"
        className="border-[#0B1F4B]/20 text-[#0B1F4B] hover:bg-[#0B1F4B]/[0.06]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Previous
      </Button>
      <Button
        type="button"
        onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
        disabled={currentStep === steps.length - 1}
        className="bg-[#C9A84C] text-[#0B1F4B] hover:bg-[#C9A84C]/90"
      >
        {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Button>
    </div>
  )
}

const stepGuides: Record<
  string,
  {
    label: string
    summary: string
    focus: string
    outcome: string
    checklist: string[]
  }
> = {
  demo: {
    label: 'Before admission',
    summary: 'The demo is a level-check session, not just a sample lecture. You see how correction happens and the teacher understands your current speaking, grammar and confidence level.',
    focus: 'Your present English level',
    outcome: 'A clear course suggestion',
    checklist: ['Bring one notebook', 'Share your goal: exam, job, school or fluency', 'Ask about batch timing before leaving'],
  },
  batch: {
    label: 'Batch selection',
    summary: 'Your batch should match your routine and learning speed. The institute helps you pick a timing where you can attend regularly and practise without breaks.',
    focus: 'Timing and course fit',
    outcome: 'A steady class routine',
    checklist: ['Choose morning or evening timing', 'Confirm course duration', 'Start with the correct level'],
  },
  practice: {
    label: 'Daily classroom work',
    summary: 'This is where improvement becomes visible. You speak, write, answer questions, make mistakes, and get corrected immediately so weak areas do not stay hidden.',
    focus: 'Speaking and writing correction',
    outcome: 'Better fluency through habit',
    checklist: ['Practise aloud in class', 'Note corrected sentences', 'Repeat weak grammar topics'],
  },
  confidence: {
    label: 'Real-world readiness',
    summary: 'The final stage connects classroom English with real situations like interviews, presentations, exams, group discussions and workplace communication.',
    focus: 'Using English naturally',
    outcome: 'Confidence in real situations',
    checklist: ['Attempt mock interviews', 'Present short topics', 'Revise feedback before next class'],
  },
}

function JourneySnapshot() {
  const { steps, currentStep } = useJourney()
  const activeStep = steps[currentStep]
  const guide = stepGuides[activeStep.id] || {
    label: `Step ${currentStep + 1} guide`,
    summary: activeStep.description,
    focus: 'Personal progress',
    outcome: 'Clear next step',
    checklist: activeStep.details,
  }

  return (
    <aside className="rounded-xl bg-[#0B1F4B] p-4 text-white">
      <div className="mb-2.5 flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-full bg-[#C9A84C] text-[#0B1F4B]">
          <MapPin className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A84C]">Today&apos;s path</p>
          <h3 className="font-heading text-xl font-bold">From visit to confidence</h3>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="rounded-lg border border-white/12 bg-white/[0.07] p-3.5"
        >
          <p className="mb-2 text-sm font-semibold text-[#C9A84C]">
            {guide.label} - Step {currentStep + 1} of {steps.length}
          </p>
          <h4 className="mb-2 font-heading text-xl font-bold leading-tight">{activeStep.title}</h4>
          <p className="text-sm leading-snug text-white/76">{guide.summary}</p>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.06] p-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A84C]">Focus</p>
              <p className="mt-1 text-sm font-semibold text-white">{guide.focus}</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.06] p-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A84C]">Result</p>
              <p className="mt-1 text-sm font-semibold text-white">{guide.outcome}</p>
            </div>
          </div>

          <div className="mt-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A84C]">What to do</p>
            <div className="grid gap-1.5">
              {guide.checklist.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm leading-snug text-white/76">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#C9A84C]" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-3 hidden rounded-lg border border-[#C9A84C]/25 bg-[#C9A84C]/10 p-3 text-sm leading-snug text-white/76 lg:block">
        Tip: move to the next step only when this step feels clear. The process works best when demo, batch choice, daily practice and confidence building happen in order.
      </div>
    </aside>
  )
}

export function Journey({
  steps,
  defaultStep = 0,
}: {
  steps: JourneyStep[]
  defaultStep?: number
}) {
  return (
    <JourneyProvider steps={steps} defaultStep={defaultStep}>
      <div className="grid gap-4 md:grid-cols-[1.04fr_0.96fr] lg:grid-cols-[1.08fr_0.92fr]">
        <Card className="border-[#0B1F4B]/12 bg-white/90 p-4 shadow-[0_18px_42px_rgba(11,31,75,0.08)]">
          <JourneyProgressBar />
          <JourneyTimeline />
          <JourneyNavigation />
        </Card>
        <JourneySnapshot />
      </div>
    </JourneyProvider>
  )
}

export {
  JourneyProvider,
  JourneyTimeline,
  JourneyProgressBar,
  JourneyNavigation,
  JourneySnapshot,
  useJourney,
}
