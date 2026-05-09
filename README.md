# MatchaFlow Analytics

A scrollytelling landing page that plays a 112-frame image sequence of a deconstructed iced matcha latte as the user scrolls. Built with Next.js 14, Framer Motion, and HTML5 Canvas.

## Prerequisites

- Node.js 18+ installed

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

| Path | Role |
|---|---|
| `app/page.tsx` | Main page with 4 scroll beats + glassmorphism overlays |
| `components/MatchaCanvas.tsx` | Canvas + frame sequence + procedural overlays |
| `app/globals.css` | Custom scrollbar, glass utilities, scroll indicator |
| `lib/utils.ts` | Math helpers (lerp, clamp, smoothstep) |
| `public/frames/` | 112 image frames (every 2nd from original 224) |

## Scroll Beats

| Beat | Scroll | Title | Canvas State |
|---|---|---|---|
| A | 0–20% | MATCHA FLOW | Full latte, condensation visible |
| B | 25–45% | DECONSTRUCTED PURITY | Cup fades, components drift apart |
| C | 50–70% | DATA-DRIVEN BREW | Droplets/bubbles suspended in mid-air |
| D | 75–95% | START EXPLORING | Components snap into stylized formation |
