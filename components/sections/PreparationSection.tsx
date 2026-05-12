'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'

const STEPS = [
  {
    step: '01',
    title: 'Source',
    description:
      'Single-origin Tencha leaves from shade-grown tea plants in Uji, Kyoto, harvested at peak chlorophyll concentration.',
  },
  {
    step: '02',
    title: 'Stone Grind',
    description:
      'Traditional granite stone milling at 30 RPM preserves volatile compounds and produces micron-fine particles.',
  },
  {
    step: '03',
    title: 'Sift & Classify',
    description:
      'Multi-stage sieving through 300-mesh screens ensures uniform particle size distribution for optimal suspension.',
  },
  {
    step: '04',
    title: 'Precision Brew',
    description:
      'Algorithmically controlled water temperature and whisking pattern extract maximum flavor and nutritional value.',
  },
  {
    step: '05',
    title: 'Analyze',
    description:
      'Real-time spectral and chemical analysis validates quality markers before serving.',
  },
]

export default function PreparationSection() {
  return (
    <section id="preparation" className="relative py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Preparation"
          title="From Leaf to Data"
          subtitle="Every step is calibrated for precision and consistency."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-white/[0.04] hidden md:block" />

          <div className="space-y-12 md:space-y-16">
            {STEPS.map((item, i) => (
              <motion.div
                key={item.step}
                className="relative flex flex-col md:flex-row gap-6 md:gap-12"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-start gap-4 md:block md:text-center md:w-20 md:flex-shrink-0">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.06] bg-ink text-xs font-mono text-matcha">
                    {item.step}
                  </span>
                </div>

                <div className="flex-1 pt-1.5">
                  <h3 className="font-serif text-lg md:text-xl text-white/80 font-light mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-white/35 leading-relaxed font-sans font-light max-w-lg">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
