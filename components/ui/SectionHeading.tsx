'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  label?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={cn(
        'max-w-2xl mb-12 md:mb-16',
        align === 'center' && 'mx-auto text-center',
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && (
        <span className="inline-block text-[10px] tracking-[0.3em] text-matcha/60 uppercase mb-4 font-sans">
          {label}
        </span>
      )}
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm md:text-base text-white/40 leading-relaxed font-sans font-light">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
