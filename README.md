<div align="center">

![ARTH Portfolio Hero Banner](./docs/images/hero-banner.jpg)

# ARTH — Creative Web Developer Portfolio

**A cinematic, animation-rich developer portfolio built with React, TypeScript, Vite, and Tailwind CSS — featuring interactive HTML5 Canvas visuals, custom magnetic cursor effects, and scroll-triggered choreography.**

[![React 18](https://img.shields.io/badge/React-18-38bdf8?style=flat-square&logo=react&logoColor=white)](./package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](./tsconfig.json)
[![Vite](https://img.shields.io/badge/Vite-Fast%20Build-646CFF?style=flat-square&logo=vite&logoColor=white)](./vite.config.ts)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS%20v3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](./tailwind.config.js)

</div>

---

> **Visual Overview:** Captures the obsidian-and-cyan visual identity of the ARTH portfolio, featuring its wireframe 3D sphere, flowing ASCII wave hero canvas, and minimalist coordinate grid aesthetic.

## Features

- Animated HTML5 Canvas preloader with rotating wireframe cube
- Custom cursor with magnetic hover effects and card tilt physics
- Live ASCII wave hero background & fixed particle network canvas
- Scroll-triggered reveal choreography (`fx-up`, `fx-clip`, `fx-stagger`, …)
- Orbiting 3D sphere timeline visual & scroll-activated skill progress bars
- Infinite tech stack marquee, glitch typography, and copy-to-clipboard contact cards

---

## Project Structure

```text
My-Portfolio/
├── docs/images/
│   └── hero-banner.jpg         # Portfolio hero showcase banner
├── index.html                  # Root HTML with Google Fonts
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx                # React entry point
    ├── App.tsx                 # Root component — assembles all sections
    ├── index.css               # Tailwind directives + animation keyframes
    ├── components/
    │   ├── Preloader.tsx       # Animated canvas loader
    │   ├── Cursor.tsx          # Custom cursor + ring follower
    │   ├── ScrollBar.tsx       # Top scroll progress bar
    │   ├── BgCanvas.tsx        # Fixed particle network background
    │   ├── Navbar.tsx          # Sticky nav with glass blur on scroll
    │   ├── Hero.tsx            # Full-screen hero + ASCII wave canvas
    │   ├── About.tsx           # About section with clip-reveal text
    │   ├── Services.tsx        # 6-card service grid
    │   ├── Story.tsx           # Orbit visual + timeline
    │   ├── Philosophy.tsx      # Manifesto quote section
    │   ├── Skills.tsx          # Animated skill bars + build cards
    │   ├── CurrentlyBuilding.tsx # Live project status rows
    │   ├── TechMarquee.tsx     # Scrolling tech ticker
    │   ├── Work.tsx            # Selected works showcase
    │   └── Contact.tsx         # Contact cards + footer
    ├── hooks/
    │   ├── useScrollReveal.ts  # IntersectionObserver for fx-* classes
    │   └── useMagnetCursor.ts  # Magnet hover + card tilt effects
    └── utils/
        └── cn.ts               # Lightweight className joiner
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Customization

| Section | File(s) |
| :--- | :--- |
| Name, tagline, social links | `src/components/Contact.tsx`, `src/components/Navbar.tsx` |
| Selected projects | `src/components/Work.tsx` |
| Skills & percentages | `src/components/Skills.tsx` |
| Services | `src/components/Services.tsx` |
| Timeline milestones | `src/components/Story.tsx` |
| Theme colors & fonts | `tailwind.config.js`, `src/index.css` |

---

Built with ♥ in India by **[Arth / Narco](https://github.com/ArthOfficial)**
