import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, ArrowRight, BookOpen, Users, Target, Heart, Lightbulb } from 'lucide-react'
import { SubpageHero } from '@/components/ui/subpage-hero'

export const metadata = {
  title: 'About',
  description:
    'Learn about Deepak Sinha English Classes, founded in 2009 in Kapashera, New Delhi. Meet the founder Deepak Sinha and discover our teaching philosophy.',
}

const values = [
  {
    icon: Target,
    title: 'Practice-First Teaching',
    desc: 'Every class involves speaking, writing and getting corrected in real time, not passive listening.',
  },
  {
    icon: Heart,
    title: 'Personal Attention',
    desc: 'Small batches ensure every student is heard, corrected and encouraged individually.',
  },
  {
    icon: Lightbulb,
    title: 'Practical Outcomes',
    desc: 'Courses are built around real goals: interviews, exams, workplace communication and daily fluency.',
  },
  {
    icon: Users,
    title: 'Inclusive Community',
    desc: 'Students from age 13 to working professionals study together in a respectful, motivating environment.',
  },
]

const milestones = [
  { year: '2009', event: 'Deepak Sinha English Classes founded in Kapashera, New Delhi.' },
  { year: '2011', event: 'Competitive English Grammar and Interview Preparation courses launched.' },
  { year: '2014', event: 'Academic English Grammar for Classes 9-12 introduced.' },
  { year: '2017', event: 'Personality Development and Active Speaking programmes added.' },
  { year: '2020', event: 'Job-Oriented English and Rapid Spoken English courses launched.' },
  { year: '2024', event: 'Continuing to serve students in South-West Delhi with expanded batch timings.' },
]

const syllabusPillars = [
  'Functional Grammar & Sentence Formation',
  'Time and Tense',
  'Parts of Speech',
  'Modals & Helping Verbs',
  'Passive Voice',
  'Conditional Sentences',
  'WH Questions & Punctuation',
  'Vocabulary & Synonyms',
  'Phrasal Verbs & Idioms',
  'One-Word Substitution',
  'Pronunciation & Accent Neutralisation',
  'Word Stress & Intonation',
  'Public Speaking & Debate',
  'Group Discussion & Role Play',
  'Interview Preparation',
  'Letter, Email & Report Writing',
]

export default function AboutPage() {
  return (
    <>
      <SubpageHero
        eyebrow="About Us"
        title="15+ Years of Transforming English Skills"
        description="Founded in 2009 by Deepak Sinha, this institute has helped students from Kapashera and South-West Delhi build confidence in grammar, speaking, writing and professional communication."
        stats={[
          { value: '2009', label: 'Established in Kapashera' },
          { value: '9', label: 'Focused English courses' },
          { value: '13+', label: 'Students age group' },
        ]}
        actions={[
          { label: 'Book Free Demo Class', href: '/admissions' },
          { label: 'Explore Courses', href: '/courses', variant: 'outline' },
        ]}
      />

      {/* About Deepak Sinha */}
      <section className="section-py subpage-section bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="soft-reveal grid lg:grid-cols-2 gap-12 items-start">
            <div className="lg:sticky lg:top-24">
              <div className="relative rounded-xl overflow-hidden shadow-xl" style={{ maxWidth: 520 }}>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/md-teacher-portrait-dtIKAMsV4qqaHOdXXg9a4yZOs4dZBt.png"
                  alt="Deepak Sinha, Founder and Director, Deepak Sinha English Classes"
                  width={520}
                  height={600}
                  className="w-full object-cover"
                />
              </div>
              <div className="mt-5 p-5 rounded-xl border border-border bg-card">
                <p className="font-semibold text-base mb-0.5" style={{ color: '#0B1F4B' }}>Deepak Sinha</p>
                <p className="text-sm text-muted-foreground mb-3">Founder, Director & Lead Instructor</p>
                <div className="flex flex-wrap gap-2">
                  {['15+ Years Teaching', 'Kapashera, Delhi', 'Grammar Expert', 'Spoken English Coach'].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: 'rgba(201,168,76,0.12)', color: '#C9A84C' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>The Founder</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-5 text-pretty" style={{ color: '#0B1F4B' }}>
                Meet Deepak Sinha
              </h2>
              <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed text-sm">
                <p>
                  Deepak Sinha started teaching English in 2009 from the belief that every student, regardless of background, deserves access to quality English education. What began as small batches in Kapashera has grown into a trusted English learning institution serving students from Class 9 through working professionals.
                </p>
                <p>
                  His teaching approach is built on one principle: real practice beats passive learning. In every session, students speak, write, get corrected and try again. This immediate feedback loop accelerates progress in a way that textbook-only teaching never can.
                </p>
                <p>
                  Deepak Sir specialises in spoken English, grammar, interview preparation and competitive exam English. His deep knowledge of functional grammar, vocabulary and pronunciation has helped students crack banking exams, clear corporate interviews, improve academic scores and build genuine day-to-day fluency.
                </p>
                <p>
                  The institute today offers nine distinct courses, with batch timings spread across the full day from 7 AM to 9 PM to accommodate school students, college goers and working adults alike.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { num: '2009', label: 'Established' },
                  { num: '9', label: 'Courses Offered' },
                  { num: '13+', label: 'Min. Student Age' },
                ].map(({ num, label }) => (
                  <div key={label} className="text-center p-4 rounded-xl border border-border bg-card">
                    <p className="font-heading font-bold text-2xl" style={{ color: '#0B1F4B' }}>{num}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-py subpage-section" style={{ backgroundColor: '#F5F3EE' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Our Philosophy</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-pretty" style={{ color: '#0B1F4B' }}>
              What Makes This Institute Different
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }, index) => (
              <div key={title} className={`soft-reveal glass-panel flex flex-col gap-4 rounded-xl border border-border p-6 shadow-[0_14px_38px_rgba(11,31,75,0.06)] ${index === 1 ? 'soft-delay-1' : index > 1 ? 'soft-delay-2' : ''}`}>
                <div
                  className="size-11 flex items-center justify-center rounded-lg"
                  style={{ backgroundColor: 'rgba(11,31,75,0.08)' }}
                >
                  <Icon size={22} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Syllabus Overview */}
      <section className="section-py subpage-section bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>What You Learn</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-5 text-pretty" style={{ color: '#0B1F4B' }}>
                A Complete English Curriculum
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The syllabus at Deepak Sinha English Classes covers every dimension of English, from foundational grammar to advanced writing, from pronunciation to professional communication.
              </p>
              <div className="flex flex-wrap gap-2">
                {syllabusPillars.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border"
                    style={{ borderColor: 'rgba(11,31,75,0.2)', color: '#0B1F4B', backgroundColor: 'rgba(11,31,75,0.04)' }}
                  >
                    <CheckCircle size={11} style={{ color: '#C9A84C' }} aria-hidden="true" />
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Our History</p>
              <h2 className="font-heading text-3xl font-bold mb-6 text-pretty" style={{ color: '#0B1F4B' }}>
                15 Years of Growth
              </h2>
              <div className="flex flex-col gap-0">
                {milestones.map(({ year, event }, i) => (
                  <div key={year} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <div
                        className="size-9 flex items-center justify-center rounded-full text-xs font-bold shrink-0"
                        style={{ backgroundColor: '#0B1F4B', color: '#C9A84C' }}
                      >
                        {year.slice(2)}
                      </div>
                      {i < milestones.length - 1 && (
                        <div className="w-px flex-1 my-1" style={{ backgroundColor: 'rgba(11,31,75,0.15)' }} aria-hidden="true" />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className="font-semibold text-xs mb-0.5" style={{ color: '#C9A84C' }}>{year}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: '#0B1F4B' }}>
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">Ready to Start Learning?</h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Attend a free demo class and see for yourself how structured, practise-based teaching can transform your English.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-lg transition-all hover:brightness-110"
              style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
            >
              Book Free Demo Class <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-lg border transition-all hover:bg-white/10 text-white"
              style={{ borderColor: 'rgba(255,255,255,0.3)' }}
            >
              <BookOpen size={16} aria-hidden="true" /> Explore Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
