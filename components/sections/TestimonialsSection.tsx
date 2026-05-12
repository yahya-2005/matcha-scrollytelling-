'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'

const TESTIMONIALS = [
  {
    quote:
      'The precision analytics completely transformed how we understand our brewing process. The visualizations are breathtaking.',
    author: 'Dr. Yuki Tanaka',
    role: 'Head of Tea Research, Kyoto Institute',
  },
  {
    quote:
      'MatchaFlow\'s data-driven approach to quality control has set a new industry standard. Our yields improved by 34%.',
    author: 'Sarah Chen',
    role: 'CEO, Premium Leaf Co.',
  },
  {
    quote:
      'The scrollytelling experience alone is worth the visit. It perfectly captures the art and science of matcha.',
    author: 'Marcus Webb',
    role: 'Design Director, Studio Form',
  },
]

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-matcha/[0.02] via-transparent to-transparent pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center">
        <SectionHeading
          label="Testimonials"
          title="Trusted by Experts"
          subtitle="Hear from tea masters, data scientists, and designers."
        />

        <div className="relative min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-2xl p-8 md:p-12"
            >
              <svg
                className="w-6 h-6 text-matcha/30 mb-6 mx-auto"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <blockquote className="text-sm md:text-base text-white/60 leading-relaxed font-serif font-light italic mb-6">
                &ldquo;{TESTIMONIALS[current].quote}&rdquo;
              </blockquote>
              <cite className="not-italic">
                <span className="block text-xs font-medium text-white/50 font-sans">
                  {TESTIMONIALS[current].author}
                </span>
                <span className="block text-[10px] text-white/25 mt-1 font-sans">
                  {TESTIMONIALS[current].role}
                </span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                i === current
                  ? 'bg-matcha w-6'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
