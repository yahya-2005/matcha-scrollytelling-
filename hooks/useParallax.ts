'use client'

import { useRef, useEffect, useCallback } from 'react'

export function useParallax(speed = 0.5) {
  const ref = useRef<HTMLDivElement>(null)
  const y = useRef(0)

  const handleScroll = useCallback(() => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const viewportCenter = window.innerHeight / 2
    const elementCenter = rect.top + rect.height / 2
    const offset = (elementCenter - viewportCenter) * speed * 0.1
    y.current = offset
    ref.current.style.transform = `translateY(${offset}px)`
  }, [speed])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return ref
}
