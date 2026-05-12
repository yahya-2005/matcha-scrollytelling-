'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/[0.03] bg-ink-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <span className="text-[11px] tracking-[0.35em] text-white/30 uppercase font-sans">
              MatchaFlow
            </span>
            <p className="mt-4 text-xs text-white/25 leading-relaxed font-sans max-w-xs">
              Precision in every drop. An immersive exploration of premium
              matcha through data and design.
            </p>
          </div>

          <div>
            <span className="text-[10px] tracking-[0.3em] text-white/20 uppercase font-sans">
              Navigation
            </span>
            <div className="mt-4 space-y-3">
              {['Story', 'Ingredients', 'Benefits', 'Preparation', 'FAQ'].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block text-xs text-white/30 hover:text-matcha transition-colors font-sans"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end justify-between">
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-xs text-white/20 hover:text-matcha transition-colors font-sans"
              aria-label="Scroll to top"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase">
                Back to top
              </span>
              <motion.span
                className="inline-block"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ↑
              </motion.span>
            </button>
            <p className="text-[10px] text-white/15 font-sans mt-8">
              &copy; {new Date().getFullYear()} MatchaFlow. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
