'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return

    const cursor = cursorRef.current
    const dot = dotRef.current
    if (!cursor || !dot) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0

    const onMouse = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`
    }

    const raf = () => {
      cursorX += (mouseX - cursorX) * 0.1
      cursorY += (mouseY - cursorY) * 0.1
      cursor.style.transform = `translate(${cursorX - 12}px, ${cursorY - 12}px)`
      requestAnimationFrame(raf)
    }

    window.addEventListener('mousemove', onMouse, { passive: true })
    raf()

    return () => window.removeEventListener('mousemove', onMouse)
  }, [prefersReduced])

  if (prefersReduced) return null

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[100] w-6 h-6 rounded-full border border-matcha/30 mix-blend-difference transition-opacity duration-300 hidden lg:block"
        style={{ willChange: 'transform' }}
        aria-hidden
      />
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[100] w-1 h-1 rounded-full bg-matcha mix-blend-difference hidden lg:block"
        style={{ transform: 'translate(0, 0)', willChange: 'transform' }}
        aria-hidden
      />
    </>
  )
}
