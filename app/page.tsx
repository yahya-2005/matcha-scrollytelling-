'use client'

import { useScroll, useTransform, motion } from 'framer-motion'
import MatchaCanvas from '@/components/MatchaCanvas'

export default function Home() {
  const { scrollYProgress } = useScroll()

  const opacityA = useTransform(
    scrollYProgress,
    [0, 0.05, 0.18, 0.22],
    [0, 1, 1, 0]
  )
  const yA = useTransform(scrollYProgress, [0, 0.22], [40, -40])

  const opacityB = useTransform(
    scrollYProgress,
    [0.25, 0.28, 0.42, 0.47],
    [0, 1, 1, 0]
  )
  const yB = useTransform(scrollYProgress, [0.25, 0.47], [40, -40])

  const opacityC = useTransform(
    scrollYProgress,
    [0.5, 0.53, 0.67, 0.72],
    [0, 1, 1, 0]
  )
  const yC = useTransform(scrollYProgress, [0.5, 0.72], [40, -40])

  const opacityD = useTransform(
    scrollYProgress,
    [0.75, 0.78, 0.9, 0.95],
    [0, 1, 1, 0]
  )
  const yD = useTransform(scrollYProgress, [0.75, 0.95], [40, -40])

  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0])
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <main>
      <MatchaCanvas />

      {/* Progress */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] z-50"
        style={{
          width: progressWidth,
          background:
            'linear-gradient(90deg, #4a7c2e, #7ecb4b, #a8e070)',
        }}
      />

      {/* Brand */}
      <div className="fixed top-8 left-8 z-40 select-none">
        <span className="text-[10px] tracking-[0.35em] text-white/30 uppercase">
          MatchaFlow
        </span>
      </div>

      {/* Beat indicator */}
      <div className="fixed top-8 right-8 z-40 select-none">
        <BeatIndicator progress={scrollYProgress} />
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
        style={{ opacity: indicatorOpacity }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.25em] text-white/20 uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent scroll-indicator" />
        </div>
      </motion.div>

      {/* ─── Scroll container ─── */}
      <div className="relative z-10">
        {/* Beat A */}
        <section className="h-screen flex items-center justify-center px-6">
          <motion.div
            className="max-w-lg w-full"
            style={{ opacity: opacityA, y: yA }}
          >
            <div className="glass rounded-2xl px-8 py-10 md:px-12 md:py-14 text-center">
              <p className="text-[10px] tracking-[0.35em] text-matcha/50 uppercase mb-4">
                Introduction
              </p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white mb-4">
                MATCHA{' '}
                <span className="text-matcha font-medium">FLOW</span>
              </h1>
              <p className="text-xs md:text-sm text-white/35 tracking-[0.2em] uppercase">
                Precision in every drop.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Transition */}
        <section className="h-[25vh]" />

        {/* Beat B */}
        <section className="h-screen flex items-center justify-center px-6">
          <motion.div
            className="max-w-lg w-full"
            style={{ opacity: opacityB, y: yB }}
          >
            <div className="glass rounded-2xl px-8 py-10 md:px-12 md:py-14 text-center">
              <p className="text-[10px] tracking-[0.35em] text-matcha/50 uppercase mb-4">
                Deconstruction
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-white mb-4">
                DECONSTRUCTED{' '}
                <span className="text-matcha font-medium">PURITY</span>
              </h2>
              <p className="text-xs md:text-sm text-white/40 leading-relaxed max-w-xs mx-auto">
                Visualizing the internal fluid dynamics of premium grade
                tea.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Transition */}
        <section className="h-[25vh]" />

        {/* Beat C */}
        <section className="h-screen flex items-center justify-center px-6">
          <motion.div
            className="max-w-lg w-full"
            style={{ opacity: opacityC, y: yC }}
          >
            <div className="glass rounded-2xl px-8 py-10 md:px-12 md:py-14 text-center">
              <p className="text-[10px] tracking-[0.35em] text-matcha/50 uppercase mb-4">
                Data
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-white mb-4">
                DATA-DRIVEN{' '}
                <span className="text-matcha font-medium">BREW</span>
              </h2>
              <p className="text-xs md:text-sm text-white/40 leading-relaxed max-w-xs mx-auto">
                Complex architecture, meticulously balanced.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Transition */}
        <section className="h-[25vh]" />

        {/* Beat D */}
        <section className="h-screen flex items-center justify-center px-6">
          <motion.div
            className="max-w-lg w-full"
            style={{ opacity: opacityD, y: yD }}
          >
            <div className="glass rounded-2xl px-8 py-10 md:px-12 md:py-14 text-center">
              <p className="text-[10px] tracking-[0.35em] text-matcha/50 uppercase mb-4">
                Finale
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-white mb-4">
                START{' '}
                <span className="text-matcha font-medium">EXPLORING</span>
              </h2>
              <p className="text-xs md:text-sm text-white/40 leading-relaxed max-w-xs mx-auto">
                Your final year project (PFE) reimagined.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Final spacer */}
        <section className="h-[25vh]" />
      </div>
    </main>
  )
}

function BeatIndicator({
  progress,
}: {
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const labels = ['A', 'B', 'C', 'D']
  const ranges = [
    [0, 0.2],
    [0.25, 0.45],
    [0.5, 0.7],
    [0.75, 0.95],
  ]

  return (
    <div className="flex gap-3">
      {labels.map((label, i) => {
        const [lo, hi] = ranges[i]
        const mid = (lo + hi) / 2
        const active = useTransform(progress, [mid - 0.05, mid, mid + 0.05], [0.3, 1, 0.3])
        return (
          <motion.span
            key={label}
            className="text-[10px] tracking-wider"
            style={{ opacity: active }}
          >
            {label}
          </motion.span>
        )
      })}
    </div>
  )
}
