'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'

const FAQS = [
  {
    q: 'What makes MatchaFlow different from traditional matcha analytics?',
    a: 'MatchaFlow combines real-time spectral analysis with traditional craftsmanship data, providing unprecedented insight into the molecular composition and quality markers of premium matcha.',
  },
  {
    q: 'How are the image sequences captured?',
    a: 'Using high-speed macro cinematography at 1000fps with polarized lighting to reveal the internal fluid dynamics and particle suspension patterns invisible to the naked eye.',
  },
  {
    q: 'Can I integrate MatchaFlow with my existing brewing equipment?',
    a: 'Yes. Our API supports integration with most precision kettles, scales, and temperature control systems for real-time quality monitoring.',
  },
  {
    q: 'What grade of matcha is used in the visualizations?',
    a: 'All visualizations use ceremonial-grade, single-origin Tencha from Uji, Kyoto — the highest classification of matcha available.',
  },
  {
    q: 'Is this technology available for commercial licensing?',
    a: 'MatchaFlow analytics platform is available for enterprise licensing. Contact our team for a demonstration and pricing.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="relative py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          label="FAQ"
          title="Common Questions"
          subtitle="Everything you need to know about MatchaFlow."
        />

        <div className="space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="glass rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="text-sm text-white/70 font-sans font-light pr-4">
                    {faq.q}
                  </span>
                  <motion.span
                    className="text-matcha/60 flex-shrink-0 text-lg leading-none"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 pb-5">
                        <p className="text-xs text-white/35 leading-relaxed font-sans font-light">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
