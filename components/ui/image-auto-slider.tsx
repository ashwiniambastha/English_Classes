import Image from 'next/image'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight } from 'lucide-react'

export type CourseSlide = {
  icon: LucideIcon
  title: string
  duration: string
  colorHex: string
  desc: string
  href: string
  image: string
  bestFor: string
  focus: string
  uniqueness: string
}

type ImageAutoSliderProps = {
  courses: CourseSlide[]
}

export function ImageAutoSlider({ courses }: ImageAutoSliderProps) {
  const duplicatedCourses = [...courses, ...courses]

  return (
    <div className="course-slider relative overflow-hidden rounded-xl border border-[#0B1F4B]/10 bg-white text-[#0B1F4B] shadow-[0_24px_70px_rgba(11,31,75,0.10)]">
      <div
        className="absolute inset-0 opacity-100"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(201,168,76,0.12), transparent 30%), radial-gradient(circle at 88% 8%, rgba(11,31,75,0.06), transparent 34%), linear-gradient(180deg, rgba(255,255,255,1), rgba(245,243,238,0.92))',
        }}
        aria-hidden="true"
      />

      <div
        className="relative z-10 px-5 py-4 md:px-6 lg:px-8"
        style={{ color: '#0B1F4B', backgroundColor: 'rgba(255,255,255,0.94)' }}
      >
        <div className="mb-3 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-2 max-w-max rounded-full border border-[#C9A84C]/40 bg-[#C9A84C]/12 px-3 py-1 text-xs font-semibold text-[#7D641F]">
              9 focused programmes
            </p>
            <h2 className="font-heading text-2xl font-bold leading-tight md:text-3xl" style={{ color: '#0B1F4B' }}>
              Courses Designed for Real Results
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed" style={{ color: 'rgba(11,31,75,0.70)' }}>
              Every course has a clear role: fluency, grammar accuracy, interview confidence, exam readiness, or workplace communication.
            </p>
          </div>

          <Link
            href="/courses"
            className="taste-action inline-flex w-max items-center justify-center gap-2 rounded-lg border border-[#C9A84C]/50 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F4B] shadow-[0_8px_18px_rgba(11,31,75,0.06)] focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
          >
            View full syllabus <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="course-scroll-container -mx-5 overflow-hidden px-5 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
          <div className="course-scroll-track flex w-max gap-3">
            {duplicatedCourses.map((course, index) => {
              const Icon = course.icon

              return (
                <Link
                  key={`${course.title}-${index}`}
                  href={course.href}
                  className="course-slide group flex w-[16rem] shrink-0 flex-col overflow-hidden rounded-xl border border-[#0B1F4B]/10 bg-white text-left shadow-[0_14px_34px_rgba(11,31,75,0.10)] md:w-[18rem] lg:w-[19rem]"
                >
                  <div className="relative h-20 overflow-hidden bg-[#F5F3EE] md:h-24">
                    <Image
                      src={course.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 19rem, (min-width: 768px) 18rem, 16rem"
                      className="object-cover opacity-90 transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4B]/28 via-transparent to-transparent" />
                    <div
                      className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-lg border border-white/70 bg-white/88 shadow-[0_8px_18px_rgba(11,31,75,0.12)] backdrop-blur"
                      style={{ color: course.colorHex }}
                    >
                      <Icon size={17} aria-hidden="true" />
                    </div>
                    <span
                      className="absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold"
                      style={{ backgroundColor: `${course.colorHex}24`, color: course.colorHex }}
                    >
                      {course.duration}
                    </span>
                  </div>

                  <div className="flex min-h-[9.75rem] flex-col gap-2 p-3.5">
                    <div>
                      <p className="mb-1 text-xs font-semibold text-[#0B1F4B]/52">{course.bestFor}</p>
                      <h3 className="font-heading text-lg font-bold leading-snug text-[#0B1F4B]">{course.title}</h3>
                    </div>

                    <p className="course-card-desc text-sm leading-relaxed text-[#0B1F4B]/68">{course.desc}</p>

                    <div className="mt-auto grid gap-1.5 border-t border-[#0B1F4B]/10 pt-2.5">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7D641F]">Focus</p>
                        <p className="course-card-detail mt-0.5 text-sm text-[#0B1F4B]/74">{course.focus}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7D641F]">Unique edge</p>
                        <p className="course-card-detail mt-0.5 text-sm text-[#0B1F4B]/74">{course.uniqueness}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: course.colorHex }}>
                        View details <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export const Component = ImageAutoSlider
