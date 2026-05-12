'use client'

import GlassCard from '@/components/ui/GlassCard'
import SectionHeading from '@/components/ui/SectionHeading'

const INGREDIENTS = [
  {
    icon: '🍃',
    title: 'Premium Matcha',
    description:
      'Finest ceremonial-grade matcha powder with brilliant emerald hue and velvety micro-particulate texture.',
  },
  {
    icon: '🧊',
    title: 'Artisanal Ice',
    description:
      'Slow-melt clear ice spheres carved from purified water to maintain concentration without dilution.',
  },
  {
    icon: '💧',
    title: 'Micro-Filtration',
    description:
      'Dual-stage reverse osmosis water at precisely 175°F for optimal compound extraction.',
  },
  {
    icon: '⚗️',
    title: 'Precision Brew',
    description:
      'Algorithmically timed whisking at 120 strokes per minute for perfect suspension and aeration.',
  },
  {
    icon: '🔬',
    title: 'Quality Analysis',
    description:
      'Real-time spectral analysis ensuring consistent L-theanine and catechin ratios in every serving.',
  },
  {
    icon: '🌱',
    title: 'Sourcing',
    description:
      'Single-origin shade-grown Tencha leaves from Uji, Kyoto, stone-ground to micron precision.',
  },
]

export default function IngredientsSection() {
  return (
    <section id="ingredients" className="relative py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Ingredients"
          title="The Anatomy of Precision"
          subtitle="Every element is meticulously sourced and measured for optimal performance."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {INGREDIENTS.map((item) => (
            <GlassCard key={item.title}>
              <span className="text-2xl mb-4 block" role="img" aria-hidden>
                {item.icon}
              </span>
              <h3 className="text-sm font-medium text-white/80 mb-2 font-sans">
                {item.title}
              </h3>
              <p className="text-xs text-white/35 leading-relaxed font-sans font-light">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
