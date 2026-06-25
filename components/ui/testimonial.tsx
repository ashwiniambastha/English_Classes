'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

export type TestimonialItem = {
  name: string
  role: string
  text: string
  stars: number
  image: string
  result: string
}

function StarRating({ count, name }: { count: number; name: string }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars from ${name}`}>
      {Array.from({ length: count }).map((_, index) => (
        <Star key={index} className="size-4 fill-[#C9A84C] text-[#C9A84C]" aria-hidden="true" />
      ))}
    </div>
  )
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: TestimonialItem
  index: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ delay: reduceMotion ? 0 : index * 0.06, duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group flex min-h-full flex-col overflow-hidden rounded-xl border border-[#0B1F4B]/10 bg-[#071739] text-white shadow-[0_22px_52px_rgba(11,31,75,0.18)]"
    >
      <div className="relative h-44 overflow-hidden bg-[#0B1F4B] md:h-48">
        <img
          src={testimonial.image}
          alt={`${testimonial.name}, ${testimonial.role}`}
          className="h-full w-full object-cover object-top opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071739] via-[#071739]/18 to-transparent" aria-hidden="true" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-heading text-xl font-bold leading-tight">{testimonial.name}</p>
            <p className="mt-1 text-sm font-medium text-white/68">{testimonial.role}</p>
          </div>
          <div className="rounded-full border border-[#C9A84C]/35 bg-[#C9A84C]/12 px-3 py-1 text-xs font-semibold text-[#F1D26F]">
            {testimonial.result}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <StarRating count={testimonial.stars} name={testimonial.name} />
          <Quote className="size-5 text-[#C9A84C]/70" aria-hidden="true" />
        </div>
        <p className="border-t border-white/12 pt-3 text-sm leading-relaxed text-white/76">
          &ldquo;{testimonial.text}&rdquo;
        </p>
      </div>
    </motion.article>
  )
}

export default function Testimonial({
  testimonials,
}: {
  testimonials: TestimonialItem[]
}) {
  return (
    <section className="homepage-panel relative overflow-hidden bg-[#F5F3EE]">
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 16% 0%, rgba(201,168,76,0.16), transparent 30%), radial-gradient(circle at 88% 16%, rgba(11,31,75,0.08), transparent 32%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <p className="mx-auto mb-4 max-w-max rounded-full border border-[#C9A84C]/35 bg-[#C9A84C]/12 px-3 py-1 text-xs font-semibold text-[#7D641F]">
            Student feedback
          </p>
          <h2 className="font-heading text-4xl font-bold leading-tight text-[#0B1F4B] text-pretty md:text-5xl">
            What Our Students Say
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#0B1F4B]/64">
            Real classroom progress from learners preparing for interviews, exams and confident everyday English.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
