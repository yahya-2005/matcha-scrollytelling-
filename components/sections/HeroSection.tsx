'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function HeroSection() {
  const prefersReduced = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReduced) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0, h = 0
    const particles: { x: number; y: number; vx: number; vy: number; s: number; o: number }[] = []

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.scale(dpr, dpr)

      particles.length = 0
      const count = Math.min(40, Math.floor((w * h) / 30000))
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.2,
          vy: -(0.1 + Math.random() * 0.3),
          s: 0.5 + Math.random() * 2,
          o: 0.1 + Math.random() * 0.3,
        })
      }
    }

    resize()
    window.addEventListener('resize', resize)

    let animId: number
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(123, 174, 55, ${p.o})`
        ctx.fill()
      }
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [prefersReduced])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden
      />

      <div className="absolute inset-0 bg-gradient-radial from-matcha/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-[10px] tracking-[0.4em] text-matcha/50 uppercase mb-6 font-sans">
            Premium Analytics
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] tracking-tight">
            Matcha
            <span className="text-gradient font-medium">Flow</span>
          </h1>
          <p className="mt-6 text-sm md:text-base text-white/35 tracking-[0.25em] uppercase font-sans font-light">
            Precision in every drop.
          </p>

          <motion.div
            className="mt-12 flex flex-col items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <a
              href="#story"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.25em] uppercase text-white/60 border border-white/10 rounded-full hover:border-matcha/30 hover:text-matcha transition-all duration-500 font-sans"
            >
              Explore the experience
            </a>
            <div className="flex flex-col items-center gap-2 mt-4">
              <span className="text-[9px] tracking-[0.3em] text-white/15 uppercase font-sans">
                Scroll to discover
              </span>
              <div className="w-px h-8 bg-gradient-to-b from-white/15 to-transparent scroll-indicator" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
