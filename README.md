# MatchaFlow

An immersive, Awwwards-inspired scrollytelling experience that visualizes the internal fluid dynamics of premium-grade matcha through a 112-frame image sequence, cinematic animations, and data-driven storytelling.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Animation:** Framer Motion (`useScroll`, `useSpring`, `useTransform`, `AnimatePresence`)
- **Rendering:** HTML5 Canvas with Retina/HiDPI support
- **Styling:** Tailwind CSS + glassmorphism + custom utilities
- **Typography:** Playfair Display (serif), Inter (sans-serif)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          Root layout with metadata + skip-to-content
│   ├── page.tsx            Orchestrator composing all sections
│   └── globals.css         Premium styles, glass utilities, fonts
├── components/
│   ├── MatchaCanvas.tsx    Canvas + 112-frame image sequence + overlays
│   ├── layout/
│   │   ├── Header.tsx      Sticky nav with scroll-aware transparency
│   │   └── Footer.tsx      Premium minimal footer
│   ├── sections/
│   │   ├── HeroSection.tsx        Cinematic intro with floating particles
│   │   ├── StorySection.tsx       Scroll-linked 4-beat storytelling
│   │   ├── IngredientsSection.tsx  6 glass cards with micro-interactions
│   │   ├── BenefitsSection.tsx    4 animated stat cards
│   │   ├── PreparationSection.tsx  5-step timeline with progressive reveal
│   │   ├── TestimonialsSection.tsx  Auto-rotating quote carousel
│   │   └── FaqSection.tsx         Accessible accordion with animations
│   └── ui/
│       ├── GlassCard.tsx          Reusable glassmorphism card
│       ├── SectionHeading.tsx     Label + title + subtitle block
│       ├── CustomCursor.tsx       Magnetic cursor (desktop, respects reduced motion)
│       └── ScrollProgress.tsx     Thin gradient progress bar
├── hooks/
│   ├── useScrollProgress.ts      Scroll + spring + transform helpers
│   ├── useReducedMotion.ts       prefers-reduced-motion detection
│   └── useParallax.ts            Scroll-driven translateY effect
├── lib/
│   └── utils.ts                  lerp, clamp, debounce, throttle, cn
└── public/
    └── frames/                   112 subsampled image frames
```

## Features

- **Cinematic Hero** with animated headline reveal and floating matcha particles
- **Scroll-Linked Canvas** — 60fps image sequence mapped to scroll position via spring physics
- **4 Story Beats** with synchronized text overlays and canvas states
- **Interactive Cards** with hover lift effects and border glow
- **Animated Statistics** with scale-in number reveals
- **Timeline Section** with staggered step animations
- **Auto-Rotating Testimonials** with smooth crossfade transitions
- **Accessible Accordion FAQ** with AnimatePresence
- **Custom Cursor** with spring physics (desktop, respects reduced motion)
- **Scroll Progress Bar** with gradient fill
- **Sticky Navigation** with scroll-aware transparency
- **Responsive** — mobile-first, adaptive typography, touch-friendly
- **Accessibility** — skip-to-content link, ARIA labels, keyboard nav, reduced motion support
- **Performance** — lazy image loading, memoized components, passive event listeners

## Design

- **Background:** `#050505` (matte black)
- **Accent:** `#7BAE37` (matcha green) with gradient variants
- **Highlight:** `#F7F4EE` (cream)
- **UI Style:** Glassmorphism with backdrop blur and subtle borders
- **Typography:** Playfair Display for headings, Inter for body
