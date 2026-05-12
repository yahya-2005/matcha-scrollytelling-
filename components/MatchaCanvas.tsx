'use client'

import { useRef, useEffect, memo } from 'react'
import { useScroll, useSpring } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const FRAME_COUNT = 112
const BG = '#050505'

interface Particle {
  x: number
  y: number
  size: number
  op: number
  phase: number
  vy: number
}

function createParticles(n: number): Particle[] {
  return Array.from({ length: n }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.5 + Math.random() * 2.5,
    op: 0.15 + Math.random() * 0.4,
    phase: Math.random() * Math.PI * 2,
    vy: 0.2 + Math.random() * 0.6,
  }))
}

const particles = createParticles(80)

function MatchaCanvasInner() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const loadedRef = useRef(false)
  const dims = useRef({ w: 0, h: 0 })
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: prefersReduced ? 200 : 50,
    damping: prefersReduced ? 50 : 20,
    mass: 0.5,
  })

  useEffect(() => {
    const imgs: HTMLImageElement[] = []
    let n = 0
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.fetchPriority = i < 10 ? 'high' : 'low'
      img.src = `/frames/frame-${String(i).padStart(3, '0')}.png`
      img.onload = img.onerror = () => {
        n++
        if (n === FRAME_COUNT) loadedRef.current = true
      }
      imgs.push(img)
    }
    framesRef.current = imgs
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      dims.current = { w, h }
    }
    resize()
    window.addEventListener('resize', resize)

    let animId: number
    let time = 0

    const render = () => {
      const dpr = window.devicePixelRatio || 1
      const progress = smoothProgress.get()
      const { w, h } = dims.current
      if (!w || !h) {
        animId = requestAnimationFrame(render)
        return
      }

      time += 0.016

      ctx.save()
      ctx.scale(dpr, dpr)

      ctx.fillStyle = BG
      ctx.fillRect(0, 0, w, h)

      const frames = framesRef.current
      if (frames.length > 0 && loadedRef.current) {
        const fi = Math.min(
          Math.floor(progress * (FRAME_COUNT - 1)),
          FRAME_COUNT - 1
        )
        const img = frames[fi]
        if (img.complete && img.naturalWidth > 0) {
          const s = Math.max(
            w / img.naturalWidth,
            h / img.naturalHeight
          )
          const iw = img.naturalWidth * s
          const ih = img.naturalHeight * s
          ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih)
        }
      } else {
        const pulse = Math.sin(time * 3) * 0.3 + 0.7
        ctx.beginPath()
        ctx.arc(w / 2, h / 2, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(123, 174, 55, ${pulse})`
        ctx.fill()
      }

      if (!prefersReduced) {
        drawVignette(ctx, w, h)
        drawGlow(ctx, w, h, progress)
        drawParticles(ctx, w, h, progress, time)
        drawScanlines(ctx, w, h, progress)
        drawConvergence(ctx, w, h, progress, time)
      }

      ctx.restore()
      animId = requestAnimationFrame(render)
    }

    render()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [smoothProgress, prefersReduced])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ background: BG }}
      aria-hidden
    />
  )
}

export default memo(MatchaCanvasInner)

function drawVignette(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createRadialGradient(
    w / 2, h / 2, Math.min(w, h) * 0.2,
    w / 2, h / 2, Math.max(w, h) * 0.65
  )
  g.addColorStop(0, 'rgba(0,0,0,0)')
  g.addColorStop(1, 'rgba(0,0,0,0.5)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

function drawGlow(ctx: CanvasRenderingContext2D, w: number, h: number, progress: number) {
  const cx = w / 2
  const cy = h * 0.45
  let i = 0.04
  if (progress > 0.2 && progress < 0.45) {
    i = 0.04 + ((progress - 0.2) / 0.25) * 0.1
  } else if (progress >= 0.45 && progress <= 0.7) {
    i = 0.14
  } else if (progress > 0.7 && progress < 0.95) {
    i = 0.14 - ((progress - 0.7) / 0.25) * 0.1
  }
  const r = Math.min(w, h) * 0.4
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
  g.addColorStop(0, `rgba(123,174,55,${i})`)
  g.addColorStop(1, 'rgba(123,174,55,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

function drawParticles(ctx: CanvasRenderingContext2D, w: number, h: number, progress: number, time: number) {
  const op = progress < 0.2 ? 0
    : progress < 0.45 ? ((progress - 0.2) / 0.25) * 0.5
    : progress < 0.7 ? 0.5
    : progress < 0.95 ? 0.5 * (1 - (progress - 0.7) / 0.25)
    : 0
  if (op < 0.01) return

  ctx.save()
  ctx.globalAlpha = op
  for (const p of particles) {
    const x = p.x * w
    const y = p.y * h + Math.sin(time * p.vy + p.phase) * 4
    ctx.beginPath()
    ctx.arc(x, y, p.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(123,174,55,${p.op})`
    ctx.fill()
  }
  ctx.restore()
}

function drawScanlines(ctx: CanvasRenderingContext2D, w: number, h: number, progress: number) {
  const op = progress > 0.45 && progress < 0.75 ? 0.03 : 0
  if (op < 0.01) return
  ctx.save()
  ctx.globalAlpha = op
  ctx.strokeStyle = '#7BAE37'
  ctx.lineWidth = 0.5
  for (let y = 0; y < h; y += 4) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }
  ctx.restore()
}

function drawConvergence(ctx: CanvasRenderingContext2D, w: number, h: number, progress: number, time: number) {
  if (progress < 0.7 || progress > 0.98) return
  const t = (progress - 0.7) / 0.28
  const cx = w / 2
  const cy = h * 0.45
  ctx.save()
  ctx.globalAlpha = t * 0.3
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + time * 0.3
    const r = 20 + t * 60 + Math.sin(time * 2 + i) * 10
    const x = cx + Math.cos(a) * r
    const y = cy + Math.sin(a) * r
    ctx.beginPath()
    ctx.arc(x, y, 1 + t * 2, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(123,174,55,${0.2 + t * 0.4})`
    ctx.fill()
  }
  ctx.restore()
}
