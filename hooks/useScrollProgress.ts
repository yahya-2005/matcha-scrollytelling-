'use client'

import { useScroll, useSpring, useTransform } from 'framer-motion'

export function useScrollProgress() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    mass: 0.5,
  })
  return { scrollYProgress, smoothProgress }
}

export function useOpacityTransform(
  progress: ReturnType<typeof useScroll>['scrollYProgress'],
  range: [number, number, number, number]
) {
  return useTransform(progress, range, [0, 1, 1, 0])
}

export function useParallaxTransform(
  progress: ReturnType<typeof useScroll>['scrollYProgress'],
  range: [number, number],
  output: [number, number]
) {
  return useTransform(progress, range, output)
}
