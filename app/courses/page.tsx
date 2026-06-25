import Link from 'next/link'
import {
  Mic, TrendingUp, BookOpen, Briefcase, GraduationCap,
  Target, Users, MessageSquare, CheckCircle, ArrowRight, Clock, ChevronRight,
} from 'lucide-react'
import { SubpageHero } from '@/components/ui/subpage-hero'

export const metadata = {
  title: 'Courses',
  description:
    'Explore all English courses at Deepak Sinha English Classes: Spoken English, Interview Prep, Grammar, Competitive English, Personality Development and more.',
}

const courses = [
  {
    id: 'spoken-english',
    icon: Mic,
    title: 'Popular Spoken English Programme',
    duration: '6 Months',
    level: 'Beginner to Intermediate',
    colorHex: '#C9A84C',
    who: 'Students, graduates, professionals who want to speak English with confidence in daily life.',
    outcomes: [
      'Speak English fluently in everyday situations',
      'Use correct grammar while speaking',
      'Improve pronunciation and word stress',
      'Build confidence through role plays and practice',
      'Develop vocabulary for daily use',
    ],
    modules: [
      'Introduction to everyday conversation',
      'Grammar foundation: tenses, sentence structure',
      'Pronunciation and vowel sounds',
      'Vocabulary: daily use words and phrases',
      'Role play: shopping, travel, office situations',
      'Question-answer practice sessions',
      'Group discussion and confidence building',
    ],
  },
  {
    id: 'rapid-spoken',
    icon: TrendingUp,
    title: 'Rapid Spoken English Programme',
    duration: 'Short-term (Intensive)',
    level: 'Beginner',
    colorHex: '#2D7A4F',
    who: 'Anyone who needs to improve their spoken English quickly for an upcoming job, interview or social situation.',
    outcomes: [
      'Speak in complete sentences within weeks',
      'Respond quickly using common English patterns',
      'Correct the most common spoken errors',
      'Build core daily-use vocabulary',
    ],
    modules: [
      'Daily-use sentence patterns',
      'Rapid response drills',
      'Common spoken errors and corrections',
      'Short conversations and dialogues',
      'Speaking practice with feedback',
    ],
  },
  {
    id: 'language-building',
    icon: BookOpen,
    title: 'Language Building Programme',
    duration: '1 Year',
    level: 'Beginner to Advanced',
    colorHex: '#0B1F4B',
    who: 'Students and professionals who want a complete transformation from grammar to speaking to writing to professional readiness.',
    outcomes: [
      'Master grammar from foundational to advanced',
      'Write letters, emails, essays and reports',
      'Speak fluently with correct pronunciation',
      'Develop personality and interview readiness',
      'Build a strong vocabulary base',
    ],
    modules: [
      'Functional grammar and all tenses',
      'Parts of speech in depth',
      'Sentence formation and transformation',
      'Vocabulary development and word building',
      'Pronunciation and accent neutralisation',
      'Speaking practice and fluency drills',
      'Writing: letters, emails, paragraphs, essays',
      'Personality development sessions',
      'Interview preparation module',
    ],
  },
  {
    id: 'interview-prep',
    icon: Briefcase,
    title: 'Interview Preparation',
    duration: '30 Days',
    level: 'Intermediate',
    colorHex: '#C9A84C',
    who: 'Job seekers, fresh graduates and anyone preparing for corporate, government or campus placements.',
    outcomes: [
      'Deliver a confident self-introduction',
      'Answer common HR questions clearly',
      'Frame structured, impressive answers',
      'Perform well in mock interview sessions',
      'Demonstrate strong body language and voice clarity',
    ],
    modules: [
      'Self-introduction: structure and delivery',
      'Common HR questions and answers',
      'Situational and behavioural questions',
      'Answer framing techniques',
      'Mock interview rounds with feedback',
      'Body language and non-verbal communication',
      'Voice clarity and modulation',
      'Confidence and composure building',
    ],
  },
  {
    id: 'academic-grammar',
    icon: GraduationCap,
    title: 'Academic English Grammar',
    duration: 'Ongoing (Term-based)',
    level: 'Classes 9, 10, 11 & 12',
    colorHex: '#2D7A4F',
    who: 'School students in Classes 9 to 12 who want to improve their English grammar scores and writing in board exams.',
    outcomes: [
      'Score better in English grammar sections',
      'Write letters, notices and essays correctly',
      'Solve editing and omission exercises',
      'Understand comprehension passages confidently',
      'Clear grammar doubts chapter by chapter',
    ],
    modules: [
      'Grammar as per CBSE/board syllabus',
      'Tenses, modals, determiners, connectors',
      'Editing and omission exercises',
      'Letter writing, notice and report formats',
      'Comprehension and reading skills',
      'Essay and paragraph writing',
      'Exam practice and doubt clearing',
    ],
  },
  {
    id: 'competitive',
    icon: Target,
    title: 'Competitive English Grammar',
    duration: '6 Months',
    level: 'Intermediate to Advanced',
    colorHex: '#0B1F4B',
    who: 'Aspirants preparing for SSC, banking (PO, Clerk), government service and other competitive exams with English sections.',
    outcomes: [
      'Score high in English sections of competitive exams',
      'Identify and correct grammatical errors quickly',
      'Master vocabulary, idioms and phrases',
      'Attempt cloze tests and reading comprehension with confidence',
      'Build exam speed and accuracy',
    ],
    modules: [
      'Error spotting and sentence correction',
      'Fill in the blanks with correct forms',
      'Synonyms, antonyms and vocabulary',
      'Idioms, phrases and one-word substitution',
      'Cloze test practice',
      'Reading comprehension',
      'Para jumbles and sentence rearrangement',
      'Mock test practice with review',
    ],
  },
  {
    id: 'personality',
    icon: Users,
    title: 'Personality Development Programme',
    duration: '30 Days',
    level: 'All levels',
    colorHex: '#C9A84C',
    who: 'Anyone who wants to improve communication, build confidence and present themselves professionally.',
    outcomes: [
      'Speak confidently in public and group settings',
      'Present ideas clearly and persuasively',
      'Handle group discussions effectively',
      'Improve body language and eye contact',
      'Tell compelling stories and give speeches',
    ],
    modules: [
      'Confidence building exercises',
      'Public speaking techniques',
      'Presentation skills',
      'Group discussion practice',
      'Body language and non-verbal communication',
      'Storytelling and narration',
      'Feedback and peer evaluation sessions',
    ],
  },
  {
    id: 'active-speaking',
    icon: MessageSquare,
    title: 'Active Speaking',
    duration: '50 Days',
    level: 'Beginner to Intermediate',
    colorHex: '#2D7A4F',
    who: 'Students who can understand English but struggle to speak it spontaneously and fluently.',
    outcomes: [
      'Speak on any given topic without hesitation',
      'Improve fluency and sentence flow',
      'Reduce common speaking errors',
      'Build vocabulary for expressive speaking',
      'Deliver short speeches and presentations',
    ],
    modules: [
      'Daily topic speaking sessions',
      'Peer conversation and dialogue practice',
      'Fluency correction with feedback',
      'Role play scenarios',
      'Short speech preparation',
      'Vocabulary building for active use',
      'Confidence review at each stage',
    ],
  },
  {
    id: 'job-oriented',
    icon: Briefcase,
    title: 'Job-Oriented English Programme',
    duration: 'Flexible',
    level: 'Intermediate',
    colorHex: '#0B1F4B',
    who: 'Working professionals, freshers joining the workforce and anyone who needs English for professional environments.',
    outcomes: [
      'Write professional emails and reports',
      'Handle phone conversations confidently',
      'Participate effectively in office meetings',
      'Present ideas and data in English',
      'Prepare a strong resume and cover letter',
    ],
    modules: [
      'Workplace English vocabulary',
      'Email writing: formal and semi-formal',
      'Phone conversation etiquette',
      'Meeting language and participation',
      'Presentation and pitch skills',
      'Resume and cover letter discussion',
      'Interview English for the corporate world',
    ],
  },
]

export default function CoursesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Our Courses"
        title="Nine Courses. One Clear Goal: English Mastery."
        description="Every programme is structured with clear durations, outcomes and syllabi, taught by Deepak Sinha with personal correction and practical exercises."
        stats={[
          { value: '9', label: 'Focused programmes' },
          { value: '7 AM', label: 'First batch timing' },
          { value: '9 PM', label: 'Last batch timing' },
        ]}
        actions={[
          { label: 'Book Free Demo Class', href: '/admissions' },
          { label: 'View All Courses', href: '#course-list', variant: 'outline' },
        ]}
      />
      {/* Page header */}
      <section className="hidden py-16 md:py-20" style={{ backgroundColor: '#0B1F4B' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Our Courses</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 text-pretty">
            Nine Courses. One Clear Goal: English Mastery.
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            Every programme is structured with clear durations, outcomes and syllabi, taught by Deepak Sinha with personal correction and practical exercises.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {courses.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="text-xs font-medium px-3 py-1.5 rounded-full border transition-colors hover:bg-white/10"
                style={{ borderColor: 'rgba(201,168,76,0.4)', color: '#C9A84C' }}
              >
                {c.title.split(' ').slice(0, 3).join(' ')}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Course cards */}
      <section id="course-list" className="section-py subpage-section bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {courses.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="taste-action rounded-full border px-3 py-1.5 text-xs font-semibold"
                style={{ borderColor: 'rgba(11,31,75,0.18)', color: '#0B1F4B', backgroundColor: 'rgba(255,255,255,0.62)' }}
              >
                {c.title.split(' ').slice(0, 3).join(' ')}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-10">
            {courses.map(({ id, icon: Icon, title, duration, level, colorHex, who, outcomes, modules }, index) => (
              <article
                key={id}
                id={id}
                className={`soft-reveal scroll-mt-20 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_18px_54px_rgba(11,31,75,0.08)] ${index % 3 === 1 ? 'soft-delay-1' : index % 3 === 2 ? 'soft-delay-2' : ''}`}
              >
                {/* Header band */}
                <div className="flex items-start gap-5 p-6 md:p-8" style={{ borderBottom: '1px solid', borderColor: 'var(--border)' }}>
                  <div
                    className="size-12 flex items-center justify-center rounded-xl shrink-0"
                    style={{ backgroundColor: `${colorHex}15` }}
                  >
                    <Icon size={24} style={{ color: colorHex }} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-heading text-xl md:text-2xl font-bold mb-2 text-pretty" style={{ color: '#0B1F4B' }}>
                      {title}
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: `${colorHex}14`, color: colorHex }}>
                        <Clock size={11} aria-hidden="true" /> {duration}
                      </span>
                      <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: 'rgba(11,31,75,0.07)', color: '#0B1F4B' }}>
                        {level}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-0">
                  {/* Who should join */}
                  <div className="p-6 md:p-8 md:border-r border-border">
                    <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: colorHex }}>Who Should Join</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{who}</p>
                  </div>

                  {/* Learning outcomes */}
                  <div className="p-6 md:p-8 md:border-r border-border border-t md:border-t-0">
                    <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: colorHex }}>What You Will Learn</p>
                    <ul className="flex flex-col gap-2">
                      {outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle size={13} className="shrink-0 mt-0.5" style={{ color: colorHex }} aria-hidden="true" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Syllabus modules */}
                  <div className="p-6 md:p-8 border-t md:border-t-0">
                    <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: colorHex }}>Syllabus Modules</p>
                    <ul className="flex flex-col gap-2">
                      {modules.map((m) => (
                        <li key={m} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <ChevronRight size={13} className="shrink-0 mt-0.5" style={{ color: colorHex }} aria-hidden="true" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between px-6 md:px-8 py-4"
                  style={{ backgroundColor: `${colorHex}08`, borderTop: '1px solid', borderColor: 'var(--border)' }}
                >
                  <p className="text-xs text-muted-foreground">Demo class available before enrolment</p>
                  <Link
                    href="/admissions"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg transition-all hover:brightness-110"
                    style={{ backgroundColor: colorHex, color: colorHex === '#0B1F4B' ? '#ffffff' : '#0B1F4B' }}
                  >
                    Enrol Now <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Syllabus */}
      <section className="section-py subpage-section" style={{ backgroundColor: '#F5F3EE' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#C9A84C' }}>Master Syllabus</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-pretty" style={{ color: '#0B1F4B' }}>
              Complete Topics Covered Across All Courses
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                area: 'Functional Grammar',
                topics: ['Sentence formation', 'Time and tense', 'Parts of speech', 'Modals', 'Zero, helping & main verbs', 'Infinitive & participles', 'Passive voice', 'Conditional sentences', 'Comparison', 'Connectors', 'Determiners', 'WH questions', 'Punctuation', 'Editing & omission'],
              },
              {
                area: 'Vocabulary',
                topics: ['Synonyms & antonyms', 'Phrasal verbs', 'Idioms & phrases', 'One-word substitution', 'Business glossary', 'Newspaper vocabulary', 'Word families', 'Context-based vocabulary'],
              },
              {
                area: 'Pronunciation & Speaking',
                topics: ['Accent neutralisation', 'Word stress', 'Vowel & consonant sounds', 'Tongue twisters', 'Intonation & modulation', 'Public speaking', 'Group discussion', 'Debate', 'Role play', 'Storytelling'],
              },
              {
                area: 'Writing Skills',
                topics: ['Formal letter writing', 'Informal letter writing', 'Email writing', 'Report writing', 'Notice writing', 'Essay writing', 'Paragraph writing', 'Note-making', 'Interview preparation'],
              },
            ].map(({ area, topics }, index) => (
              <div key={area} className={`soft-reveal glass-panel rounded-xl border border-border p-6 shadow-[0_14px_38px_rgba(11,31,75,0.06)] ${index === 1 ? 'soft-delay-1' : index > 1 ? 'soft-delay-2' : ''}`}>
                <h3 className="font-semibold text-sm mb-4" style={{ color: '#0B1F4B' }}>{area}</h3>
                <ul className="flex flex-col gap-2">
                  {topics.map((t) => (
                    <li key={t} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="size-1.5 rounded-full shrink-0" style={{ backgroundColor: '#C9A84C' }} aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: '#0B1F4B' }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">Not Sure Which Course to Pick?</h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Attend a free demo class and speak with Deepak Sir directly. He will guide you to the programme that suits your goals and current level.
          </p>
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-lg transition-all hover:brightness-110"
            style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
          >
            Book Free Demo Class <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
