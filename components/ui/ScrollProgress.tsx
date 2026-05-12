'use client'

import { useScroll, useTransform, motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const opacity = useTransform(scrollYProgress, [0, 0.03], [1, 0])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 h-[2px] z-50"
        style={{
          width,
          background:
            'linear-gradient(90deg, #4A7C2E, #7BAE37, #8BC34A, #A8D676)',
        }}
      />
      <motion.div
        className="fixed top-3 left-1/2 -translate-x-1/2 z-50"
        style={{ opacity }}
      >
        <span className="text-[9px] tracking-[0.35em] text-white/15 uppercase font-sans">
          Scroll
        </span>
      </motion.div>
    </>
  )
}
