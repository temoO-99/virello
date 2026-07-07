# Virello - Premium Digital Agency Website

A world-class, production-ready agency website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Premium Design**: Ultra-clean layout with glassmorphism, subtle gradients, and modern aesthetics
- **Bilingual Support**: Full English/Arabic support with instant language switching (no page refresh)
- **Advanced Animations**: Scroll-triggered animations, magnetic buttons, custom cursor, parallax effects
- **Responsive Design**: Pixel-perfect on mobile, tablet, laptop, desktop, and ultra-wide screens
- **RTL Support**: Complete RTL layout for Arabic with flipped icons and adapted navigation
- **Performance Optimized**: Static export, optimized images, code splitting, 60 FPS animations

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v3
- Framer Motion
- Lucide React
- Sharp (image optimization)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (static export)
npm run build
```

## Project Structure

```
virello/
├── app/
│   ├── components/     # Reusable components (Navbar, ScrollReveal, etc.)
│   ├── sections/       # Page sections (Hero, Services, etc.)
│   ├── globals.css     # Global styles & Tailwind
│   ├── layout.tsx      # Root layout with metadata
│   └── page.tsx        # Main page assembling all sections
├── hooks/
│   └── useLanguage.tsx # Language context provider
├── lib/
│   └── utils.ts        # Utility functions
├── messages/
│   ├── en.json         # English translations
│   └── ar.json         # Arabic translations
├── public/
│   └── images/         # Static images
├── next.config.js      # Next.js config (static export)
└── tailwind.config.ts  # Tailwind configuration
```

## Deployment

The project is configured for static export (`output: 'export'`). Deploy the `dist` folder to any static hosting provider:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## Language Switching

- Toggle between EN/AR via the navbar switcher
- Language preference is saved to localStorage
- Browser language is auto-detected on first visit
- All content, layout direction, and icons adapt instantly

## Performance

- Static HTML generation
- Lazy-loaded sections
- Optimized animations (will-change, transform)
- Minimal JavaScript bundle
- Lighthouse score target: 95+

## License

Proprietary - Virello Digital Agency
