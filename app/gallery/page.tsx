'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ZoomIn } from 'lucide-react'
import { SubpageHero } from '@/components/ui/subpage-hero'

const categories = ['All', 'Classroom', 'Speaking Sessions', 'Events', 'Institute']

const galleryItems = [
  {
    src: '/classroom-students.png',
    alt: 'Students attending English grammar class at Deepak Sinha English Classes',
    category: 'Classroom',
    caption: 'Grammar & sentence formation in session',
  },
  {
    src: '/spoken-english-class.png',
    alt: 'Group discussion and spoken English practice session',
    category: 'Speaking Sessions',
    caption: 'Spoken English group discussion practice',
  },
  {
    src: '/interview-prep.png',
    alt: 'Mock interview preparation training at the institute',
    category: 'Events',
    caption: 'Mock interview training session',
  },
  {
    src: '/gallery-1.png',
    alt: 'Students listening to instructor at the whiteboard',
    category: 'Classroom',
    caption: 'Interactive whiteboard teaching session',
  },
  {
    src: '/gallery-2.png',
    alt: 'Students participating in spoken English group activity',
    category: 'Speaking Sessions',
    caption: 'Peer conversation and confidence building',
  },
  {
    src: '/gallery-3.png',
    alt: 'Certificate distribution ceremony at the institute',
    category: 'Events',
    caption: 'Course completion certificate ceremony',
  },
]

function GalleryGrid({
  items,
  onOpen,
}: {
  items: typeof galleryItems
  onOpen: (i: number) => void
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((item, i) => (
        <button
          key={item.src}
          className={`soft-reveal group relative overflow-hidden rounded-2xl border border-border bg-muted shadow-[0_16px_42px_rgba(11,31,75,0.10)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${i % 3 === 1 ? 'soft-delay-1' : i % 3 === 2 ? 'soft-delay-2' : ''}`}
          style={{ aspectRatio: '4/3' }}
          onClick={() => onOpen(i)}
          aria-label={`View larger: ${item.alt}`}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
          {/* Overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4"
            style={{ background: 'linear-gradient(to top, rgba(11,31,75,0.85) 0%, transparent 60%)' }}>
            <p className="text-white text-sm font-medium text-left">{item.caption}</p>
            <div className="absolute top-4 right-4 size-9 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'rgba(201,168,76,0.9)' }}>
              <ZoomIn size={16} style={{ color: '#0B1F4B' }} aria-hidden="true" />
            </div>
          </div>
          {/* Category badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{ backgroundColor: 'rgba(11,31,75,0.8)', color: '#C9A84C' }}>
            {item.category}
          </div>
        </button>
      ))}
    </div>
  )
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((g) => g.category === activeCategory)

  const openLightbox = (i: number) => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () => setLightboxIndex((prev) => prev !== null ? (prev - 1 + filtered.length) % filtered.length : null)
  const nextImage = () => setLightboxIndex((prev) => prev !== null ? (prev + 1) % filtered.length : null)

  return (
    <>
      <SubpageHero
        eyebrow="Gallery"
        title="Life at Deepak Sinha English Classes"
        description="A glimpse into our classrooms, speaking sessions, mock interviews and events. Real students, real learning."
        stats={[
          { value: 'Live', label: 'Classroom practice' },
          { value: 'Mock', label: 'Interview training' },
          { value: 'Group', label: 'Speaking sessions' },
        ]}
        actions={[
          { label: 'Book Free Demo Class', href: '/admissions' },
          { label: 'Contact Institute', href: '/contact', variant: 'outline' },
        ]}
      />

      {/* Gallery section */}
      <section className="section-py subpage-section bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Gallery categories">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 text-sm font-medium rounded-full border transition-all duration-200"
                style={
                  activeCategory === cat
                    ? { backgroundColor: '#0B1F4B', color: '#ffffff', borderColor: '#0B1F4B' }
                    : { backgroundColor: 'transparent', color: '#0B1F4B', borderColor: 'rgba(11,31,75,0.25)' }
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <GalleryGrid items={filtered} onOpen={openLightbox} />
          ) : (
            <p className="text-center text-muted-foreground py-20">No images in this category yet.</p>
          )}

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Photos are used with consent. Privacy is respected. Contact us to update or remove any image.
          </p>
        </div>
      </section>

      {/* Call to action strip */}
      <section className="subpage-section py-14" style={{ backgroundColor: '#F5F3EE' }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3" style={{ color: '#0B1F4B' }}>
            Want to Be Part of This?
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Attend a free demo class and experience the classroom yourself. No registration fee, no commitment.
          </p>
          <a
            href="/admissions"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-lg transition-all hover:brightness-110"
            style={{ backgroundColor: '#0B1F4B', color: '#ffffff' }}
          >
            Book Your Free Demo Class
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.92)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 size-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>

          {/* Prev/Next */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 size-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white text-xl font-bold"
            onClick={(e) => { e.stopPropagation(); prevImage() }}
            aria-label="Previous image"
          >
            &#8249;
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 size-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white text-xl font-bold"
            onClick={(e) => { e.stopPropagation(); nextImage() }}
            aria-label="Next image"
          >
            &#8250;
          </button>

          <div
            className="relative max-w-3xl w-full rounded-xl overflow-hidden"
            style={{ maxHeight: '80vh', aspectRatio: '4/3' }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm text-center px-4">
            {filtered[lightboxIndex].caption}
          </p>
        </div>
      )}
    </>
  )
}
