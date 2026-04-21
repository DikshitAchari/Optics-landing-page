# High-End Eyesight — Premium Optical SPA

A premium optical store single-page application built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Tailwind + CSS variables
│   ├── layout.jsx           # Root layout
│   └── page.jsx             # Main SPA entry point
│
├── components/
│   ├── Navbar.jsx           # Sticky nav with SPA routing
│   ├── Hero.jsx             # Auto-sliding carousel
│   ├── Footer.jsx           # Footer with newsletter
│   └── sections/
│       ├── HomeSection.jsx      # Stats, collections, why us, testimonials
│       ├── AboutSection.jsx     # Story, timeline 2009–2024, team
│       ├── ProductsSection.jsx  # 18 products with lens-type filters
│       ├── ServicesSection.jsx  # 4 services + How It Works
│       ├── StoresSection.jsx    # 2 stores + Google Maps
│       └── ContactSection.jsx   # Appointment form + FAQs
│
├── tailwind.config.js
├── next.config.js
├── postcss.config.js
└── package.json
```

---

## 🎨 Color Palette

| Name          | Hex       | Usage                    |
|---------------|-----------|--------------------------|
| Soft Sage     | `#A8BDB2` | Accents, highlights      |
| Light Cream   | `#F5F5F0` | Page background          |
| Charcoal Black| `#111111` | Text, buttons, dark bars |
| Light Gray    | `#E5E5E5` | Borders, dividers        |

---

## ✨ Features

- **Single-Page Application** — All navigation stays on one page with animated section switching
- **Hero Carousel** — 4 slides, auto-advances every 4 seconds, arrow + dot controls
- **Framer Motion** — Fade + slide transitions between sections, staggered reveals
- **Products Filter** — Filter 18 products by Blue-Cut / Progressive / Transition / Single Vision
- **Services Tabs** — Switch between 4 services with animated content swap
- **FAQ Accordion** — Animated open/close
- **Contact Form** — Full appointment booking form with success state
- **Responsive** — Mobile-first, works on all screen sizes
- **Google Maps** — Embedded iframes for both store locations

---

## 📦 Dependencies

- `next` 14.2.4
- `react` 18
- `framer-motion` 11
- `tailwindcss` 3
