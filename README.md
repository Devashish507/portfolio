# Devashish Kaware — Portfolio

A high-fidelity, interactive portfolio built with React 19, Three.js, and GSAP. Features WebGL 3D scenes, Rapier physics, smooth scroll, and a neo-brutalist design system.

---

## 🎨 Design System

**Concept:** Playful chaos, engineered precision.

| Token | Value | Usage |
|-------|-------|-------|
| `--lavender` | `#B7A3FF` | Main surface (55%) |
| `--chartreuse` | `#C8FF2E` | CTAs, highlights, accent |
| `--tomato` | `#FF4A2E` | 3D objects, cursor, badges |
| `--ink` | `#130F1F` | Text & dark sections (25%) |
| `--cream` | `#F6F2FF` | Light text on dark |

**Typography:**
- Display: `Bricolage Grotesque Variable` (fluid sizes via `clamp()`)
- Mono/Labels: `JetBrains Mono`

---

## 🛠 Stack

| Layer | Tech |
|-------|------|
| Framework | React 19 + TypeScript + Vite 7 |
| Styling | Tailwind CSS 3.4 + CSS custom properties |
| Animation | Framer Motion 12, GSAP 3 + ScrollTrigger |
| Smooth scroll | Lenis (wired into GSAP ticker) |
| 3D | Three.js, @react-three/fiber v9, @react-three/drei |
| Physics | @react-three/rapier (Rapier WASM) |
| Postprocessing | @react-three/postprocessing |
| Icons | lucide-react |
| Fonts | @fontsource-variable/bricolage-grotesque, @fontsource/jetbrains-mono |

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Lint
npm run lint
```

---

## 📁 Architecture

```
src/
  data/
    content.ts          # Single source of truth for all content
  hooks/
    useLenis.ts         # Lenis smooth scroll + GSAP ScrollTrigger
    useReducedMotion.ts # prefers-reduced-motion detection
    useWebGLSupport.ts  # GPU tier detection (high/mid/low/unsupported)
    useCursorState.ts   # Global cursor state machine
  three/
    Scene.tsx           # Persistent fixed Canvas (aria-hidden)
    HeroScene.tsx       # Torus knot + glass blob + icosahedron
    AboutScene.tsx      # Glass rings tunnel + cube
    SkillsScene.tsx     # Rapier physics skill pills
    ProjectsScene.tsx   # Curved cylinder project planes
    TimelineScene.tsx   # CatmullRom tube ribbon + nodes
    ContactScene.tsx    # Magnetic sphere + particles
  components/
    ui/
      CustomCursor.tsx  # Morphing tomato blob cursor
      GlassNav.tsx      # Sticky glass-blur pill nav + mobile menu
      LoadingScreen.tsx # Tomato sphere inflator + count-up
    sections/
      Hero.tsx          # Full-bleed name + draggable cards
      About.tsx         # Ink bg + neo-brutalist status card
      Capabilities.tsx  # Skill categories + pill grid (id="skills")
      Projects.tsx      # Project card grid + modal detail
      Journey.tsx       # Animated timeline (id="journey")
      CompetitiveProgramming.tsx  # CP platform cards
      Contact.tsx       # Chartreuse bg + CTAs + social
```

---

## ♿ Accessibility

- All content lives in semantic HTML; the canvas is `aria-hidden`
- `prefers-reduced-motion`: no scroll-scrub, static 3D, instant transitions
- Chartreuse `focus-visible` rings on all interactive elements
- Alt text on profile image
- Keyboard-navigable nav with `role="button"` and Enter key support

## 📱 Responsive

- Fluid typography with `clamp()` — works from 360px
- Mobile menu with staggered slide-in animation
- 3D canvas hidden on no-WebGL devices with CSS fallback
- `dpr` capped at `[1, 1.75]`; physics bodies reduced on mobile

## ⚡ Performance

- Three.js code-split into 6 separate chunks (lazy-loaded)
- Per-section 3D scenes only mount when active
- GPU tier detection disables postprocessing on low-end hardware
- `frameloop="demand"` when canvas not visible
- Lenis + GSAP ticker integration for 60fps smooth scroll

---

## 🌐 Deploying to Vercel

```bash
# No config needed — Vite output to /dist is auto-detected
vercel --prod
```

Add `vercel.json` only if you need rewrites.

---

© 2026 Devashish Kaware
