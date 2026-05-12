'use client'

import { useScroll, useTransform, motion } from 'framer-motion'
import MatchaCanvas from '@/components/MatchaCanvas'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const BEATS = [
  {
    id: 'a',
    label: 'Introduction',
    title: ['MATCHA', 'FLOW'],
    subtitle: 'Precision in every drop.',
    range: [0, 0.05, 0.18, 0.22] as [number, number, number, number],
    yRange: [0, 0.22] as [number, number],
  },
  {
    id: 'b',
    label: 'Deconstruction',
    title: ['DECONSTRUCTED', 'PURITY'],
    subtitle: 'Visualizing the internal fluid dynamics of premium grade tea.',
    range: [0.25, 0.28, 0.42, 0.47] as [number, number, number, number],
    yRange: [0.25, 0.47] as [number, number],
  },
  {
    id: 'c',
    label: 'Data',
    title: ['DATA-DRIVEN', 'BREW'],
    subtitle: 'Complex architecture, meticulously balanced.',
    range: [0.5, 0.53, 0.67, 0.72] as [number, number, number, number],
    yRange: [0.5, 0.72] as [number, number],
  },
  {
    id: 'd',
    label: 'Finale',
    title: ['START', 'EXPLORING'],
    subtitle: 'Your final year project (PFE) reimagined.',
    range: [0.75, 0.78, 0.9, 0.95] as [number, number, number, number],
    yRange: [0.75, 0.95] as [number, number],
  },
]

function BeatCard({
  beat,
  index,
}: {
  beat: (typeof BEATS)[0]
  index: number
}) {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, beat.range, [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, beat.yRange, [40, -40])

  return (
    <motion.div
      className="max-w-lg w-full"
      style={{ opacity, y }}
    >
      <div className="glass rounded-2xl px-8 py-10 md:px-12 md:py-14 text-center">
        <span className="text-[10px] tracking-[0.35em] text-matcha/50 uppercase mb-4 block font-sans">
          {beat.label}
        </span>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-light tracking-tight text-white mb-4 leading-tight">
          {beat.title[0]}{' '}
          <span className="text-gradient font-medium">{beat.title[1]}</span>
        </h2>
        <p className="text-xs md:text-sm text-white/40 leading-relaxed max-w-xs mx-auto font-sans font-light">
          {beat.subtitle}
        </p>
      </div>
    </motion.div>
  )
}

export default function StorySection() {
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const labels = ['A', 'B', 'C', 'D']
  const ranges: [number, number][] = [
    [0, 0.2],
    [0.25, 0.45],
    [0.5, 0.7],
    [0.75, 0.95],
  ]

  return (
    <section id="story" className="relative">
      <MatchaCanvas />

      {/* Beat indicator */}
      <div className="fixed top-8 right-8 z-30 select-none hidden md:block">
        <div className="space-y-2">
          {labels.map((label, i) => {
            const [lo, hi] = ranges[i]
            const mid = (lo + hi) / 2
            const active = useTransform(
              scrollYProgress,
              [mid - 0.05, mid, mid + 0.05],
              [0.3, 1, 0.3]
            )
            return (
              <motion.span
                key={label}
                className="block text-[10px] tracking-wider text-white/30 font-sans text-right"
                style={{ opacity: active }}
              >
                {label}
              </motion.span>
            )
          })}
        </div>
      </div>

      {/* Scroll content */}
      <div className="relative z-10">
        {BEATS.map((beat, i) => (
          <div key={beat.id}>
            <section className="h-screen flex items-center justify-center px-6">
              <BeatCard beat={beat} index={i} />
            </section>
            {i < BEATS.length - 1 && (
              <section
                className="h-[25vh]"
                aria-hidden
              />
            )}
          </div>
        ))}
        <section className="h-[25vh]" aria-hidden />
      </div>
    </section>
  )
}
