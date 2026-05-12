'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/ui/GlassCard'
import SectionHeading from '@/components/ui/SectionHeading'

const BENEFITS = [
  {
    stat: '99.8%',
    label: 'Purity Rating',
    description:
      'Premium-grade matcha with minimal impurities for the cleanest analytical data.',
  },
  {
    stat: '280x',
    label: 'Antioxidant Power',
    description:
      'EGCG concentration measured at 280 times greater than standard brewed green tea.',
  },
  {
    stat: '5hrs',
    label: 'Sustained Focus',
    description:
      'L-theanine and caffeine synergy providing extended mental clarity without crash.',
  },
  {
    stat: '120°F',
    label: 'Optimal Brew Temp',
    description:
      'Precision temperature control preserving delicate amino acid profiles.',
  },
]

export default function BenefitsSection() {
  return (
    <section id="benefits" className="relative py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Benefits"
          title="Measurable Excellence"
          subtitle="Every metric tells a story of uncompromising quality and precision."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {BENEFITS.map((item) => (
            <GlassCard key={item.label} className="text-center">
              <motion.span
                className="block text-3xl md:text-4xl font-serif text-gradient font-medium mb-2"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {item.stat}
              </motion.span>
              <span className="text-[10px] tracking-[0.25em] text-matcha/60 uppercase font-sans">
                {item.label}
              </span>
              <p className="mt-3 text-xs text-white/35 leading-relaxed font-sans font-light">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
