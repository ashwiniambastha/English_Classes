import Image from 'next/image'
import Link from 'next/link'
import { ImageAutoSlider, type CourseSlide } from '@/components/ui/image-auto-slider'
import { InstituteForYou } from '@/components/ui/institute-for-you'
import { Journey, type JourneyStep } from '@/components/ui/journey'
import Testimonial, { type TestimonialItem } from '@/components/ui/testimonial'
import {
  CheckCircle,
  ChevronRight,
  Phone,
  ArrowRight,
  Users,
  Clock,
  Award,
  BookOpen,
  MessageSquare,
  TrendingUp,
  Mic,
  GraduationCap,
  Briefcase,
  Target,
} from 'lucide-react'

export const metadata = {
  title: 'Deepak Sinha English Classes - Build English Skills for Exams, Interviews & Real Life',
  description:
    'Structured classroom English training in Kapashera, New Delhi. Spoken English, Grammar, Interview Prep and more. Estd. 2009. Book your free demo class.',
}

const courses: CourseSlide[] = [
  {
    icon: Mic,
    title: 'Popular Spoken English',
    duration: '6 Months',
    colorHex: '#C9A84C',
    desc: 'Daily conversation, grammar foundation, pronunciation, vocabulary and confidence building with role play.',
    href: '/courses#spoken-english',
    image: '/spoken-english-class.png',
    bestFor: 'Best for daily confidence',
    focus: 'Conversation, pronunciation, grammar foundation',
    uniqueness: 'Role-play practice with correction after every speaking turn',
  },
  {
    icon: TrendingUp,
    title: 'Rapid Spoken English',
    duration: 'Short-term',
    colorHex: '#2D7A4F',
    desc: 'Short-term speaking improvement, rapid response drills, daily-use sentences and real-time correction.',
    href: '/courses#rapid-spoken',
    image: '/gallery-1.png',
    bestFor: 'Best for quick improvement',
    focus: 'Fast speaking drills and daily-use sentences',
    uniqueness: 'Short sprint format for learners who need visible progress quickly',
  },
  {
    icon: BookOpen,
    title: 'Language Building Programme',
    duration: '1 Year',
    colorHex: '#0B1F4B',
    desc: 'Grammar, vocabulary, pronunciation, speaking, writing, personality development and interview readiness.',
    href: '/courses#language-building',
    image: '/classroom-students.png',
    bestFor: 'Best for complete transformation',
    focus: 'Grammar, fluency, writing and personality development',
    uniqueness: 'One-year path that connects classroom basics to real confidence',
  },
  {
    icon: Briefcase,
    title: 'Interview Preparation',
    duration: '30 Days',
    colorHex: '#C9A84C',
    desc: 'Self introduction, HR questions, answer framing, mock interviews, body language and voice clarity.',
    href: '/courses#interview-prep',
    image: '/interview-prep.png',
    bestFor: 'Best for job interviews',
    focus: 'HR answers, body language and mock interviews',
    uniqueness: 'Practice answers aloud until they sound natural and confident',
  },
  {
    icon: GraduationCap,
    title: 'Academic English Grammar',
    duration: 'Classes 9-12',
    colorHex: '#2D7A4F',
    desc: 'Grammar, writing formats, comprehension, exam practice, editing, omission and doubt clearing.',
    href: '/courses#academic-grammar',
    image: '/gallery-2.png',
    bestFor: 'Best for school exams',
    focus: 'Grammar rules, writing formats and comprehension',
    uniqueness: 'Exam-focused correction for editing, omission and writing tasks',
  },
  {
    icon: Target,
    title: 'Competitive English',
    duration: '6 Months',
    colorHex: '#0B1F4B',
    desc: 'Grammar accuracy, error spotting, vocabulary, idioms, phrases, cloze test and reading comprehension.',
    href: '/courses#competitive',
    image: '/gallery-3.png',
    bestFor: 'Best for exam aspirants',
    focus: 'Error spotting, vocabulary and reading comprehension',
    uniqueness: 'Accuracy-first training for SSC, banking and government exam patterns',
  },
  {
    icon: Users,
    title: 'Personality Development',
    duration: '30 Days',
    colorHex: '#C9A84C',
    desc: 'Confidence, presentation, public speaking, body language, group discussion and storytelling.',
    href: '/courses#personality',
    image: '/classroom-students.png',
    bestFor: 'Best for presentation confidence',
    focus: 'Public speaking, group discussion and body language',
    uniqueness: 'Builds stage presence through speeches, stories and feedback',
  },
  {
    icon: MessageSquare,
    title: 'Active Speaking',
    duration: '50 Days',
    colorHex: '#2D7A4F',
    desc: 'Daily topic speaking, fluency correction, peer conversation, role play and short speeches.',
    href: '/courses#active-speaking',
    image: '/spoken-english-class.png',
    bestFor: 'Best for speaking practice',
    focus: 'Daily topics, peer conversation and fluency correction',
    uniqueness: 'Keeps learners speaking every class instead of only listening',
  },
  {
    icon: Briefcase,
    title: 'Job-Oriented English',
    duration: 'Flexible',
    colorHex: '#0B1F4B',
    desc: 'Workplace English, email writing, phone conversations, meeting language and presentation skills.',
    href: '/courses#job-oriented',
    image: '/interview-prep.png',
    bestFor: 'Best for working professionals',
    focus: 'Emails, meetings, calls and workplace presentation',
    uniqueness: 'Practical office English for real work conversations',
  },
]

const trustHighlights = [
  { icon: Award, label: 'Estd. 2009', sub: '15+ years of teaching' },
  { icon: Users, label: 'Students 13+', sub: 'All age groups welcome' },
  { icon: BookOpen, label: 'Free Demo Class', sub: 'Before you enrol' },
  { icon: Clock, label: '7 AM - 9 PM', sub: 'Weekday batches' },
]

const teachingSteps: JourneyStep[] = [
  {
    id: 'demo',
    title: 'Attend a Free Demo',
    description: 'Visit the institute and experience a live class session before making any commitment.',
    details: ['Observe the teaching style in person', 'Ask questions about your English level', 'Understand which course fits your goal'],
  },
  {
    id: 'batch',
    title: 'Enrol in Your Batch',
    description: 'Choose a batch timing between 7 AM and 9 PM that suits your schedule.',
    details: ['Pick a timing that fits school, college or work', 'Start with the course level that matches you', 'Join a batch with steady classroom practice'],
  },
  {
    id: 'practice',
    title: 'Learn Through Practice',
    description: 'Engage in structured lessons with personal correction, role plays and regular feedback.',
    details: ['Speak, write and get corrected in class', 'Practise role plays, interviews and real conversations', 'Build grammar accuracy through repeated use'],
  },
  {
    id: 'confidence',
    title: 'Build Real Confidence',
    description: 'From grammar foundations to fluent speaking and interview readiness, with steady practice at every step.',
    details: ['Use English naturally in real situations', 'Prepare for exams, interviews and workplace needs', 'Leave with confidence built through habit'],
  },
]

const testimonials: TestimonialItem[] = [
  {
    name: 'Anjali Sharma',
    role: 'Working Professional',
    text: "Deepak Sir's teaching style is outstanding. My spoken English improved dramatically within the first two months. The correction after each session made a huge difference.",
    stars: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=600&h=700&auto=format&fit=crop',
    result: 'Speaking',
  },
  {
    name: 'Rohit Verma',
    role: 'Class 12 Student',
    text: 'I joined for academic grammar and was amazed at how clearly every concept was explained. My exam scores improved significantly.',
    stars: 5,
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=600&h=700&auto=format&fit=crop',
    result: 'Grammar',
  },
  {
    name: 'Priya Negi',
    role: 'MBA Graduate',
    text: 'The Interview Preparation course gave me the confidence I needed. I cleared three rounds of interviews with ease after practising here.',
    stars: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&h=700&auto=format&fit=crop',
    result: 'Interview',
  },
  {
    name: 'Sandeep Kumar',
    role: 'Bank PO Aspirant',
    text: 'Competitive English grammar was covered thoroughly. Error spotting, vocabulary and reading comprehension became much stronger.',
    stars: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&h=700&auto=format&fit=crop',
    result: 'Exams',
  },
]

const faqs = [
  {
    q: 'Who can join Deepak Sinha English Classes?',
    a: 'Students aged 13 and above can join. We welcome school students, college students, working professionals and job seekers.',
  },
  {
    q: 'Is a demo class available before joining?',
    a: 'Yes. A free demo class is available before admission. You can visit the institute during class timings to attend a session.',
  },
  {
    q: 'What are the class timings?',
    a: 'Classes run Monday to Friday from 7:00 AM to 9:00 PM. Multiple batches are available to fit different schedules.',
  },
  {
    q: 'How do I reach the institute?',
    a: '2nd Floor, Jag Shanti Hospital Building, Near Prachin Shiv Mandir, Opposite Fun & Food Village, Kapashera, New Delhi - 110037.',
  },
  {
    q: 'What courses are available for exam preparation?',
    a: 'We offer Academic English Grammar (Classes 9-12), Competitive English Grammar (6 months) and other focused programmes for SSC, banking and government exam aspirants.',
  },
  {
    q: 'How is teaching different here from other institutes?',
    a: 'Every student receives personal correction after speaking or writing. Classes focus on practice, not just theory, with role plays, mock interviews and structured feedback sessions.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="homepage-panel relative overflow-hidden" style={{ backgroundColor: '#0B1F4B' }}>
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(ellipse 60% 80% at 75% 50%, #C9A84C, transparent)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 lg:items-center">
            {/* Left */}
            <div>
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6"
                style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}
              >
                <Image
                  src="/deepak-sinha-logo.jpeg"
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 rounded-full object-cover"
                  aria-hidden="true"
                />
                Established 2009 - Kapashera, New Delhi
              </div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.4rem] xl:text-6xl font-bold text-white leading-tight mb-5 text-pretty">
                Build English skills for{' '}
                <span style={{ color: '#C9A84C' }}>exams,</span>{' '}
                <span style={{ color: '#C9A84C' }}>interviews</span>{' '}
                and real life.
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-6 max-w-xl">
                Live classroom training for grammar, speaking, writing and interviews, with personal correction in every session.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/admissions"
                  className="taste-action inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-3.5 text-base font-semibold rounded-lg shadow-lg focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
                  style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
                >
                  Book Demo Class <ChevronRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  href="/courses"
                  className="taste-action inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-3.5 text-base font-semibold rounded-lg border text-white focus-visible:ring-2 focus-visible:ring-white/70"
                  style={{ borderColor: 'rgba(255,255,255,0.3)' }}
                >
                  Explore Courses
                </Link>
              </div>
            </div>

            {/* Right teacher photo */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative" style={{ maxWidth: 480 }}>
                <div
                  className="absolute -right-6 -top-6 z-10 hidden size-24 overflow-hidden rounded-full border-2 border-[#C9A84C] bg-[#0B1F4B] shadow-2xl md:block"
                  aria-hidden="true"
                >
                  <Image
                    src="/deepak-sinha-logo.jpeg"
                    alt=""
                    width={96}
                    height={96}
                    className="size-full object-cover"
                  />
                </div>
                <div
                  className="absolute -top-3 -left-3 w-full h-full rounded-xl pointer-events-none"
                  style={{ border: '2px solid rgba(201,168,76,0.35)' }}
                  aria-hidden="true"
                />
                <div className="relative rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/md-teacher-portrait-7tgStYzHvuZxqdgcWEEkNpb8SzSP0b.png"
                    alt="Deepak Sinha, Founder and Director of Deepak Sinha English Classes, teaching"
                    width={480}
                    height={580}
                    className="max-h-[min(34rem,calc(100svh-9rem))] w-full object-cover"
                    priority
                  />
                </div>
                <div
                  className="absolute bottom-3 left-3 flex size-20 flex-col items-center justify-center rounded-full shadow-xl text-center sm:-bottom-5 sm:-left-5 sm:size-24"
                  style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
                  aria-label="15 plus years of teaching"
                >
                  <span className="font-heading font-bold text-xl leading-none sm:text-2xl">15+</span>
                  <span className="px-2 text-[11px] font-semibold leading-snug sm:text-xs">Years Teaching</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="homepage-strip" style={{ backgroundColor: '#F5F3EE' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustHighlights.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-4">
                <div
                  className="flex items-center justify-center size-12 rounded-lg shrink-0"
                  style={{ backgroundColor: 'rgba(11,31,75,0.08)' }}
                >
                  <Icon size={22} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>{label}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses showcase */}
      <section className="homepage-panel bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <ImageAutoSlider courses={courses} />
        </div>
      </section>

      {/* About Deepak Sinha */}
      <section className="homepage-panel" style={{ backgroundColor: '#0B1F4B' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr] lg:gap-10 lg:items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl xl:text-5xl font-bold text-white mb-4 leading-tight text-pretty">
                Learn from Deepak Sinha, 15+ Years of English Teaching
              </h2>
              <p className="text-white/78 text-base leading-relaxed mb-5 max-w-2xl md:text-lg">
                Deepak Sinha founded this institute in 2009 with a clear mission: to make quality English education accessible to every student in South-West Delhi. His teaching focuses on real practice over rote learning. Every student speaks, writes and gets corrected in class.
              </p>
              <ul className="flex flex-col gap-2.5 mb-6">
                {[
                  'Personal correction after every speaking and writing exercise',
                  'Structured syllabus covering grammar, vocabulary and fluency',
                  'Small batch sizes for individual attention',
                  'Real-world scenarios: interviews, emails, group discussions',
                  'Flexible batch timings from 7 AM to 9 PM',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-white/82 text-base leading-snug">
                    <CheckCircle size={18} className="shrink-0 mt-0.5" style={{ color: '#C9A84C' }} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="taste-action inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-3 text-sm font-semibold rounded-lg focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
                style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
              >
                Read About the Institute <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/classroom-students.png"
                alt="Students attending an English class at Deepak Sinha English Classes"
                width={540}
                height={400}
                className="max-h-[min(28rem,calc(100svh-10rem))] rounded-xl object-cover w-full shadow-2xl"
                style={{ maxWidth: 540 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="homepage-panel homepage-panel-compact" style={{ backgroundColor: '#F5F3EE' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="mx-auto mb-5 max-w-5xl text-center md:mb-6">
            <h2 className="font-heading text-3xl font-bold text-pretty md:text-4xl lg:whitespace-nowrap lg:text-5xl" style={{ color: '#0B1F4B' }}>
              Your Journey to Fluent English
            </h2>
            <p className="mx-auto mt-2 max-w-5xl text-sm leading-relaxed text-muted-foreground md:whitespace-nowrap md:text-base">
              A simple path from first visit to fluent practice, designed to make joining easy and progress visible.
            </p>
          </div>
          <Journey steps={teachingSteps} />
        </div>
      </section>

      {/* Who can join */}
      <InstituteForYou />

      {/* Testimonials */}
      <Testimonial testimonials={testimonials} />

      {/* Gallery preview */}
      <section className="homepage-panel bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-pretty" style={{ color: '#0B1F4B' }}>
                Inside the Classroom
              </h2>
            </div>
            <Link
              href="/gallery"
              className="hidden sm:flex items-center gap-1 text-sm font-medium hover:underline"
              style={{ color: '#0B1F4B' }}
            >
              View All <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { src: '/gallery-1.png', alt: 'Classroom session at Deepak Sinha English Classes' },
              { src: '/gallery-2.png', alt: 'Group discussion practice session' },
              { src: '/gallery-3.png', alt: 'Certificate distribution ceremony' },
            ].map(({ src, alt }) => (
              <div key={src} className="taste-media relative overflow-hidden rounded-xl bg-muted" style={{ aspectRatio: '4/3' }}>
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo CTA */}
      <section className="homepage-panel" style={{ backgroundColor: '#0B1F4B' }}>
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5 text-pretty">
            Start with a Free Demo Class
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Come in, sit in a class, and experience the teaching before you enrol. No pressure, no commitment. Open to students aged 13 and above.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/admissions"
              className="taste-action inline-flex items-center justify-center gap-2 whitespace-nowrap px-8 py-4 text-base font-semibold rounded-lg shadow-lg focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
              style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
            >
              Book Demo Class <ChevronRight size={18} aria-hidden="true" />
            </Link>
            <a
              href="tel:9654026602"
              className="taste-action inline-flex items-center justify-center gap-2 whitespace-nowrap px-8 py-4 text-base font-semibold rounded-lg border text-white focus-visible:ring-2 focus-visible:ring-white/70"
              style={{ borderColor: 'rgba(255,255,255,0.3)' }}
            >
              <Phone size={16} aria-hidden="true" /> Call 9654026602
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="homepage-panel bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-8">
          <div className="flex flex-col gap-8">
            <div>
              <p className="mb-5 max-w-max rounded-full border border-[#0B1F4B]/10 bg-[#F5F3EE] px-3 py-1 text-xs font-semibold text-[#0B1F4B]/70">
                FAQ
              </p>
              <h2 className="font-heading text-4xl font-bold leading-tight text-pretty md:text-5xl" style={{ color: '#0B1F4B' }}>
                Frequently Asked Questions
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0B1F4B]/66 md:text-lg">
                Find answers to common questions about joining, batches, courses and classroom teaching.
              </p>
            </div>

            <div className="grid gap-3">
              {[
                { icon: BookOpen, title: 'Free demo', text: 'Experience one live class before joining.' },
                { icon: Clock, title: 'Class timings', text: 'Morning, afternoon and evening batches available.' },
                { icon: Award, title: 'Expert teaching', text: 'Personalized attention with proven methods.' },
              ].map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-lg border border-[#0B1F4B]/10 bg-white p-4 shadow-[0_10px_28px_rgba(11,31,75,0.08)]"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F0EFEA] text-[#0B1F4B]">
                    <Icon size={17} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold" style={{ color: '#0B1F4B' }}>{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#0B1F4B]/70">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="tel:9654026602"
              className="taste-action inline-flex w-max items-center justify-center gap-2 rounded-lg bg-[#0B1F4B] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(11,31,75,0.16)] focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
            >
              Contact Us <Phone size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map(({ q, a }, index) => (
              <details
                key={q}
                open={index === 0}
                className="group rounded-lg border border-[#0B1F4B]/10 bg-white shadow-[0_8px_18px_rgba(11,31,75,0.05)] transition-colors open:border-[#C9A84C]/35"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-3 text-left text-sm font-semibold transition-colors hover:bg-[#F5F3EE] md:px-5" style={{ color: '#0B1F4B' }}>
                  <span>{q}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#0B1F4B]/10 bg-[#F5F3EE] text-[#0B1F4B]/70">
                    <ChevronRight size={15} className="transition-transform duration-200 ease-out group-open:rotate-90" aria-hidden="true" />
                  </span>
                </summary>
                <div className="px-4 pb-4 pt-0 text-sm leading-relaxed text-[#0B1F4B]/62 md:px-5">
                  {a}
                </div>
              </details>
            ))}

            <div className="rounded-lg border border-[#0B1F4B]/10 bg-[#F7F7F5] p-4">
              <div className="flex items-start gap-4">
                <BookOpen className="mt-1 size-5 shrink-0 text-[#0B1F4B]" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold" style={{ color: '#0B1F4B' }}>Still have questions?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B1F4B]/62">
                    Our team can help you choose the right batch and course before you join.
                  </p>
                  <a
                    href="tel:9654026602"
                    className="taste-action mt-4 inline-flex items-center gap-2 rounded-md border border-[#0B1F4B]/12 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F4B] shadow-[0_6px_14px_rgba(11,31,75,0.05)]"
                  >
                    <Users size={15} aria-hidden="true" /> Talk to our team
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}
