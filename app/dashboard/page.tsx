'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  User, Calendar, Clock, BookOpen, FileText, BarChart2,
  Bell, Download, LogOut, ShieldAlert, CheckCircle2,
  AlertCircle, ChevronRight, TrendingUp
} from 'lucide-react'

// ─── Demo data ────────────────────────────────────────────────────────────────
const student = {
  name: 'Arjun Mehta',
  id: 'DSEC-2024-047',
  course: 'Popular Spoken English Programme',
  batch: '6:00 PM - 7:00 PM',
  batchDays: 'Mon - Fri',
  admissionDate: '3 March 2025',
  mentor: 'Deepak Sinha',
  paymentStatus: 'Paid',
  nextClass: 'Tomorrow - 6:00 PM',
  completionPercent: 68,
}

const attendance = [
  { month: 'March', total: 22, present: 20, percent: 91 },
  { month: 'April', total: 22, present: 19, percent: 86 },
  { month: 'May', total: 20, present: 18, percent: 90 },
  { month: 'June', total: 14, present: 12, percent: 86 },
]

const assignments = [
  { title: 'Write a 200-word self-introduction', due: '22 Jun 2025', status: 'Submitted' },
  { title: 'Role play: Ordering at a restaurant', due: '25 Jun 2025', status: 'Pending' },
  { title: 'Listen and summarise: TED Talk excerpt', due: '27 Jun 2025', status: 'Pending' },
  { title: 'Fill in the blanks: Modal verbs exercise', due: '18 Jun 2025', status: 'Submitted' },
]

const testScores = [
  { week: 'Week 12', topic: 'Modal Verbs', score: 17, total: 20 },
  { week: 'Week 11', topic: 'Tenses Practice', score: 16, total: 20 },
  { week: 'Week 10', topic: 'WH Questions', score: 15, total: 20 },
  { week: 'Week 9', topic: 'Vocabulary Set 3', score: 18, total: 20 },
  { week: 'Week 8', topic: 'Prepositions', score: 14, total: 20 },
]

const notices = [
  { id: 1, text: 'Class on 21 June will start at 6:30 PM (30-minute delay).', date: '19 Jun 2025', type: 'info' },
  { id: 2, text: 'Monthly assessment scheduled for 28 June. Prepare tenses and modal verbs.', date: '18 Jun 2025', type: 'important' },
  { id: 3, text: 'New study material for Unit 7 uploaded. Check Study Materials.', date: '15 Jun 2025', type: 'info' },
]

const materials = [
  { title: 'Unit 1 - Introductions & Greetings', type: 'PDF', size: '1.2 MB' },
  { title: 'Unit 2 - Present Tenses Workbook', type: 'PDF', size: '980 KB' },
  { title: 'Unit 3 - Modal Verbs Reference Sheet', type: 'PDF', size: '640 KB' },
  { title: 'Unit 4 - WH Questions Practice Set', type: 'PDF', size: '720 KB' },
  { title: 'Unit 5 - Common Spoken Patterns', type: 'PDF', size: '1.1 MB' },
  { title: 'Unit 6 - Vocabulary Builder Set 1 & 2', type: 'PDF', size: '850 KB' },
  { title: 'Unit 7 - Pronouncing Long Vowels', type: 'PDF', size: '550 KB' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, accent }: {
  icon: React.ElementType; label: string; value: string; sub?: string; accent?: string
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
        <div className="size-8 flex items-center justify-center rounded-lg" style={{ backgroundColor: 'rgba(11,31,75,0.07)' }}>
          <Icon size={15} style={{ color: accent ?? '#0B1F4B' }} aria-hidden="true" />
        </div>
      </div>
      <div>
        <p className="font-heading font-bold text-2xl leading-none" style={{ color: '#0B1F4B' }}>{value}</p>
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const isPending = status === 'Pending'
  return (
    <span
      className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full"
      style={{
        backgroundColor: isPending ? 'rgba(201,168,76,0.12)' : 'rgba(45,122,79,0.12)',
        color: isPending ? '#9a7a1a' : '#2D7A4F',
      }}
    >
      {status}
    </span>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const router = useRouter()
  const [authChecked, setAuthChecked] = useState(false)

  useEffect(() => {
    const auth = sessionStorage.getItem('dsec_demo_auth')
    if (!auth) {
      router.replace('/login')
    } else {
      setAuthChecked(true)
    }
  }, [router])

  function handleLogout() {
    sessionStorage.removeItem('dsec_demo_auth')
    router.push('/login')
  }

  if (!authChecked) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="size-8 border-2 border-navy/30 border-t-navy rounded-full animate-spin" style={{ borderTopColor: '#0B1F4B' }} aria-label="Loading" />
      </div>
    )
  }

  const latestAttendance = attendance[attendance.length - 1]

  return (
    <div className="subpage-section relative min-h-screen overflow-hidden" style={{ backgroundColor: '#F5F3EE' }}>
      <div className="absolute left-[-12rem] top-40 size-96 rounded-full bg-[#0B1F4B]/10 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-[-10rem] right-[-9rem] size-96 rounded-full bg-[#C9A84C]/16 blur-3xl" aria-hidden="true" />
      {/* Dashboard header */}
      <div style={{ backgroundColor: '#0B1F4B' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="size-12 rounded-xl flex items-center justify-center font-heading font-bold text-lg shrink-0"
              style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
              aria-hidden="true"
            >
              {student.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <p className="text-white font-semibold text-lg leading-tight">{student.name}</p>
              <p className="text-white/60 text-xs">{student.course}</p>
              <p className="text-xs mt-0.5" style={{ color: '#C9A84C' }}>ID: {student.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-medium text-white/70 hover:text-white transition-colors underline underline-offset-2"
            >
              Back to website
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border transition-all hover:bg-white/10"
              style={{ borderColor: 'rgba(255,255,255,0.25)', color: '#ffffff' }}
            >
              <LogOut size={13} aria-hidden="true" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Demo banner */}
      <div
        className="border-b"
        style={{ backgroundColor: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.3)' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-2.5 flex items-center gap-2">
          <ShieldAlert size={14} style={{ color: '#C9A84C' }} aria-hidden="true" />
          <p className="text-xs text-muted-foreground">
            <strong style={{ color: '#0B1F4B' }}>Demo Dashboard:</strong> All data shown is for demonstration only.
            Real backend authentication, database and role-based access control must be implemented before production use.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 flex flex-col gap-8">

        {/* Stats row */}
        <div className="soft-reveal grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={TrendingUp} label="Course Progress" value={`${student.completionPercent}%`} sub="of programme complete" accent="#2D7A4F" />
          <StatCard icon={CheckCircle2} label="Attendance" value={`${latestAttendance.percent}%`} sub={`${latestAttendance.present}/${latestAttendance.total} days this month`} accent="#2D7A4F" />
          <StatCard icon={BarChart2} label="Last Test Score" value={`${testScores[0].score}/${testScores[0].total}`} sub={testScores[0].topic} accent="#C9A84C" />
          <StatCard icon={Clock} label="Next Class" value="Tomorrow" sub={`${student.batch} - ${student.batchDays}`} />
        </div>

        {/* Main content grid */}
        <div className="soft-reveal soft-delay-1 grid lg:grid-cols-3 gap-6">

          {/* Left column */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Profile summary */}
            <section className="bg-card border border-border rounded-xl overflow-hidden" aria-labelledby="profile-heading">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User size={16} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                  <h2 id="profile-heading" className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>My Profile</h2>
                </div>
              </div>
              <div className="p-5 grid sm:grid-cols-2 gap-x-8 gap-y-3">
                {[
                  { label: 'Student ID', value: student.id },
                  { label: 'Course', value: student.course },
                  { label: 'Batch Timing', value: `${student.batch} (${student.batchDays})` },
                  { label: 'Admission Date', value: student.admissionDate },
                  { label: 'Instructor', value: student.mentor },
                  { label: 'Payment Status', value: student.paymentStatus },
                ].map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-0.5">
                    <span className="text-xs text-muted-foreground">{label}</span>
                    <span className="text-sm font-medium" style={{ color: '#0B1F4B' }}>{value}</span>
                  </div>
                ))}
              </div>
              {/* Progress bar */}
              <div className="px-5 pb-5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-muted-foreground">Course completion</span>
                  <span className="text-xs font-semibold" style={{ color: '#2D7A4F' }}>{student.completionPercent}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(11,31,75,0.1)' }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${student.completionPercent}%`, backgroundColor: '#2D7A4F' }}
                    role="progressbar"
                    aria-valuenow={student.completionPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Course completion progress"
                  />
                </div>
              </div>
            </section>

            {/* Assignments */}
            <section className="bg-card border border-border rounded-xl overflow-hidden" aria-labelledby="assignments-heading">
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <FileText size={16} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                <h2 id="assignments-heading" className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>Assignments</h2>
              </div>
              <div className="divide-y divide-border">
                {assignments.map((a) => (
                  <div key={a.title} className="px-5 py-4 flex items-start sm:items-center justify-between gap-3 flex-col sm:flex-row">
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#0B1F4B' }}>{a.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Due: {a.due}</p>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                ))}
              </div>
            </section>

            {/* Weekly Test Scores */}
            <section className="bg-card border border-border rounded-xl overflow-hidden" aria-labelledby="scores-heading">
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <BarChart2 size={16} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                <h2 id="scores-heading" className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>Weekly Test Scores</h2>
              </div>
              <div className="p-5 flex flex-col gap-3">
                {testScores.map((t) => {
                  const pct = Math.round((t.score / t.total) * 100)
                  return (
                    <div key={t.week}>
                      <div className="flex items-center justify-between mb-1">
                        <div>
                          <span className="text-xs font-semibold" style={{ color: '#0B1F4B' }}>{t.week}</span>
                          <span className="text-xs text-muted-foreground ml-2">{t.topic}</span>
                        </div>
                        <span className="text-xs font-bold" style={{ color: pct >= 80 ? '#2D7A4F' : pct >= 60 ? '#C9A84C' : '#dc2626' }}>
                          {t.score}/{t.total}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(11,31,75,0.1)' }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: pct >= 80 ? '#2D7A4F' : pct >= 60 ? '#C9A84C' : '#dc2626',
                          }}
                          role="progressbar"
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${t.week} score: ${t.score} out of ${t.total}`}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6">

            {/* Notices */}
            <section className="bg-card border border-border rounded-xl overflow-hidden" aria-labelledby="notices-heading">
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <Bell size={16} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                <h2 id="notices-heading" className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>Notices</h2>
              </div>
              <div className="divide-y divide-border">
                {notices.map((n) => (
                  <div key={n.id} className="px-5 py-4 flex items-start gap-3">
                    {n.type === 'important'
                      ? <AlertCircle size={14} className="shrink-0 mt-0.5" style={{ color: '#C9A84C' }} aria-hidden="true" />
                      : <CheckCircle2 size={14} className="shrink-0 mt-0.5" style={{ color: '#2D7A4F' }} aria-hidden="true" />
                    }
                    <div>
                      <p className="text-xs leading-relaxed" style={{ color: '#0B1F4B' }}>{n.text}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{n.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Attendance */}
            <section className="bg-card border border-border rounded-xl overflow-hidden" aria-labelledby="attendance-heading">
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <Calendar size={16} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                <h2 id="attendance-heading" className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>Attendance</h2>
              </div>
              <div className="p-5 flex flex-col gap-3">
                {attendance.map((a) => (
                  <div key={a.month}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium" style={{ color: '#0B1F4B' }}>{a.month}</span>
                      <span className="text-xs font-semibold" style={{ color: a.percent >= 85 ? '#2D7A4F' : '#C9A84C' }}>
                        {a.present}/{a.total} days ({a.percent}%)
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(11,31,75,0.1)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${a.percent}%`, backgroundColor: a.percent >= 85 ? '#2D7A4F' : '#C9A84C' }}
                        role="progressbar"
                        aria-valuenow={a.percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${a.month} attendance: ${a.percent}%`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Study Materials */}
            <section className="bg-card border border-border rounded-xl overflow-hidden" aria-labelledby="materials-heading">
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <BookOpen size={16} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                <h2 id="materials-heading" className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>Study Materials</h2>
              </div>
              <div className="divide-y divide-border">
                {materials.map((m) => (
                  <div key={m.title} className="px-5 py-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium leading-snug" style={{ color: '#0B1F4B' }}>{m.title}</p>
                      <p className="text-xs text-muted-foreground">{m.type} | {m.size}</p>
                    </div>
                    <button
                      className="shrink-0 size-7 flex items-center justify-center rounded-md hover:bg-muted transition-colors"
                      aria-label={`Download ${m.title}`}
                      onClick={() => alert('Download will be available once real file storage is connected.')}
                    >
                      <Download size={13} style={{ color: '#0B1F4B' }} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* Upcoming class strip */}
        <div
          className="soft-reveal soft-delay-2 rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{ backgroundColor: 'rgba(11,31,75,0.04)', borderColor: 'rgba(11,31,75,0.15)' }}
        >
          <div className="flex items-center gap-3">
            <div className="size-10 flex items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: '#0B1F4B' }}>
              <Clock size={16} style={{ color: '#C9A84C' }} aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: '#0B1F4B' }}>Next Class: {student.nextClass}</p>
              <p className="text-xs text-muted-foreground">Topic: Role Play - Ordering at a Restaurant &amp; Restaurant Vocabulary</p>
            </div>
          </div>
          <a
            href={`tel:9654026602`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg shrink-0 transition-all hover:brightness-110"
            style={{ backgroundColor: '#0B1F4B', color: '#ffffff' }}
          >
            Call Institute <ChevronRight size={13} aria-hidden="true" />
          </a>
        </div>

      </div>
    </div>
  )
}
