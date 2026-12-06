# Dharun Vijay M — Developer Portfolio

Personal developer portfolio for **Dharun Vijay M** (`Sri Sairam Engineering College, Chennai` — B.E. Computer Science and Engineering, 2nd Year), built with React, TypeScript, Vite, GSAP, Lenis, and Framer Motion.

---

## Overview

- **Theme & Typography:** Dark editorial palette (`#080808`, `#111111`, `#E0443D`, `#F2F0EA`) paired with `Syne`, `DM Sans`, and `JetBrains Mono`.
- **Hero Stage:** Continuous 2.5D perspective rotation for the transparent turntable studio portrait over rotating orbital floor rings and desktop pointer parallax.
- **Scroll-Controlled Sequence:** Persistent left-aligned transparent 3D cartoon avatar (`scrub: 1.2`) panning smoothly from head to full body across *About Me*, *Skills*, *My Learnings*, and *Personal Introduction* with alternating zigzag sections.
- **Selected Projects Showcase:**
  - **TT Academy Manager** — Live full-stack table tennis academy platform (`Next.js`, `TypeScript`, `Tailwind CSS`, `Supabase`, `PostgreSQL`).
  - **J.A.R.V.I.S.** — Private local Windows desktop AI voice assistant showcase (no public repository or private secrets exposed).
  - **FutureMe Vault** — Live encrypted digital time capsule web application.
  - **CheckMate** — Live recurring checklist and daily routine manager.
  - **Agripassport** — Currently in development.
- **Table Tennis:** Concise highlight featuring a live action photograph (`National-level table tennis player with 10 years of experience.`).
- **Contact & Legal Routes:** Interactive email copy, GitHub, LinkedIn, `/privacy-policy`, `/terms-and-conditions`, and SPA 404 fallback.

---

## Technologies Used

- **Core:** React 19, TypeScript 5, Vite 6
- **Routing:** React Router DOM v7
- **Animation & Smooth Scroll:** GSAP (`ScrollTrigger`), Lenis, Framer Motion

---

## Local Development

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/DharunVijay018/Dharun-Portfolio.git
cd Dharun-Portfolio
npm install
```

### Start Development Server

```bash
npm run dev
```

### Type Check & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Deployment (GitHub + Vercel)

This project is a static frontend SPA requiring **no environment variables**. Build configuration is specified cleanly in [`vercel.json`](vercel.json):

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Routing:** SPA fallback rewrites all routes to `/index.html`.
- **Live Website URL:** [https://dharun-portfolio-theta.vercel.app](https://dharun-portfolio-theta.vercel.app)

Automatic future deployments trigger automatically via Vercel's GitHub integration on pushes to `main` (production) and pull-request/feature branches (preview deployments).
