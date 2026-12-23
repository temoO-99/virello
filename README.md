# Virello

A bilingual (English and Arabic) website for a digital agency, with animated sections and a full right-to-left layout.

**[Live demo](https://virello-omega.vercel.app/)**

> Concept demo. Virello is fictional. Its clients, statistics, projects and testimonials are sample content.

![Home page of the Virello demo](docs/home.jpg)

## Features

- Switches between English and Arabic without a page reload
- Starts in Arabic for visitors whose browser is set to Arabic, and remembers later choices
- All text lives in two translation files, `en.json` and `ar.json`
- Custom cursor, magnetic buttons, scroll progress bar, loading screen and animated counters
- Portfolio grid with category filters
- Contact form with loading and success states (front end only, nothing is sent)

## Built with

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, Framer Motion, Lucide icons

## Project structure

```
virello/
├── app/
│   ├── components/   # Navbar, cursor, buttons, counters, scroll effects
│   ├── sections/     # One file per page section
│   ├── layout.tsx    # Metadata and language provider
│   └── page.tsx      # Puts the sections together
├── hooks/            # useLanguage: current language, direction and translations
├── lib/              # Small helpers
└── messages/         # en.json and ar.json
```

## Run it locally

Needs Node.js 18.18 or newer.

```bash
git clone https://github.com/temoO-99/virello.git
cd virello/virello
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` and `npm start` for a production build.

---

Built by [Hatem Mohamed](https://github.com/temoO-99) · [LinkedIn](https://www.linkedin.com/in/hatem-mohamed-4b5785175)
