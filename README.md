# ARTH — Creative Web Developer Portfolio

A cinematic, animation-rich portfolio built with **React + TypeScript + Vite + Tailwind CSS**.

## ✨ Features

- Animated canvas preloader with rotating wireframe cube
- Custom cursor with magnetic hover effects
- ASCII wave hero background
- Scroll-triggered reveal animations (`fx-up`, `fx-clip`, `fx-stagger`, …)
- Animated particle network background
- Orbiting 3D sphere visual
- Skill progress bars with scroll-activated fill
- Scrolling tech name marquee
- Copy-to-clipboard contact cards
- Glitch text effect, floating badge, India tricolour stripe

## 📁 Project Structure

```
My-Portfolio/
├── index.html                  # Root HTML with Google Fonts
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx                # React entry point
    ├── App.tsx                 # Root component — assembles all sections
    ├── index.css               # Tailwind directives + all global/animation CSS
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

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠 Tech Stack

- **React 18** + **TypeScript**
- **Vite** — lightning-fast dev/build
- **Tailwind CSS v3** — utility styling
- **HTML5 Canvas** — preloader, particles, ASCII wave
- **CSS animations** — all scroll reveals, glitch, orbits, marquee

## 📝 Customisation

| What to change | Where |
|---|---|
| Name, tagline, social links | `src/components/Contact.tsx`, `Navbar.tsx` |
| Projects | `src/components/Work.tsx` |
| Skills / percentages | `src/components/Skills.tsx` |
| Services | `src/components/Services.tsx` |
| Timeline milestones | `src/components/Story.tsx` |
| Colours / fonts | `tailwind.config.js` + `src/index.css` |

---

Built with ♥ in India by **Arth / Narco**
