'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Story', href: '#story' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Preparation', href: '#preparation' },
  { label: 'FAQ', href: '#faq' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
        scrolled
          ? 'bg-ink/80 backdrop-blur-xl border-b border-white/[0.03]'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-[11px] tracking-[0.35em] text-white/40 uppercase font-sans hover:text-matcha transition-colors"
        >
          MatchaFlow
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] tracking-[0.2em] text-white/30 uppercase font-sans hover:text-white/70 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden relative w-6 h-5 text-white/40"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span
            className={cn(
              'absolute top-0 left-0 w-full h-[1.5px] bg-current transition-all duration-300',
              menuOpen && 'top-1/2 -translate-y-1/2 rotate-45'
            )}
          />
          <span
            className={cn(
              'absolute top-1/2 -translate-y-1/2 left-0 w-full h-[1.5px] bg-current transition-all duration-300',
              menuOpen && 'opacity-0'
            )}
          />
          <span
            className={cn(
              'absolute bottom-0 left-0 w-full h-[1.5px] bg-current transition-all duration-300',
              menuOpen && 'top-1/2 -translate-y-1/2 -rotate-45'
            )}
          />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden bg-ink/95 backdrop-blur-xl border-t border-white/[0.03]"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 py-8 space-y-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-sm tracking-[0.2em] text-white/40 uppercase font-sans hover:text-white/70 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
