# 🎓 MAKAUT B.Tech CSE/IT CGPA Calculator

<div align="center">
  <p><strong>A premium, client-side progressive web application designed exclusively for B.Tech students under Maulana Abul Kalam Azad University of Technology (MAKAUT), West Bengal.</strong></p>

  [![Next.js 14](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![Tailwind CSS 3](https://img.shields.io/badge/Tailwind-CSS_3-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![Framer Motion](https://img.shields.io/badge/Framer-Motion-E902B5?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
</div>

<br />

## ✨ Features

- **Accurate Credit-Weighted Math:** Hardcoded internal logic follows MAKAUT’s exact university credit structures across 8 semesters to calculate precise Credit Indices, YGPA, and Cumulative GPA.
- **Skeuomorphic Dark Aesthetics:** Implements a state-of-the-art multi-layered "surface" dark design, completely avoiding standard flat UI. Features interactive glowing rings, deep inset shadows, colored neon bleeds, and smooth 3D tracking.
- **Micro-Interactions & Physics:** Utilizes `framer-motion` for spring-physics layout transitions, staggered entrance reveals, custom animated mascot SVGs, and rewarding celebration confetti conditionally triggered upon attaining high scores!
- **Strict Formula Translations:** Explicit calculation models handling raw floating points, correctly applying the new exact MAKAUT percentage formula: `(CGPA - 0.75) * 10`.
- **Print Optimization:** Embedded `@media print` directives intelligently format data and strip out dark backgrounds/shadows to ensure generating highly readable, professional paper PDF reports.
- **Zero-Latency Client-Side:** Processes 100% locally to ensure total student tracking privacy without server lag. No backend configurations required.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| ---------- | ------- |
| **Next.js 14** (App Router) | React Framework architecture, build-optimization, fast-refresh state management. |
| **Tailwind CSS v3** | Fully customized utility configuration including tailored `surface` color mappings and bespoke typography directives. |
| **Framer Motion** | Orchestration of all complex view interpolations, value counters, SVG ring animations, and staggered mounting. |
| **Lucide React** | Premium lightweight dynamic vector icons. |
| **React-to-Print** | Elegant capture and export of the primary component tables handling standard letter formatting. |

---

## 🚀 Getting Started

To get a native local environment running:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) and `npm` installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/makaut-cgpa-calculator.git
   cd makaut-cgpa-calculator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *Note: This project relies on locked versions (Next 14.2, React 18). Running a standard install ensures zero collision errors.*

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Experience the Application:**
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the outcome.

---

## 📐 Project Architecture

The codebase relies strictly on a pure component-driven separation of concerns.

- **`app/`**: Root initialization logic (`layout.tsx`), Global configurations (`globals.css`), and orchestration (`page.tsx`).
- **`components/`**: Granular UI features isolated for maintainability.
   - *Logic Models*: `SemesterTable.tsx`, `SemesterRow.tsx`
   - *Display Cards*: `CGPACard.tsx`, `PercentageCard.tsx`, `YGPACard.tsx`
   - *Ornamental Elements*: `ConfettiEffect.tsx`, `HeroSection.tsx`, `BackgroundShapes.tsx`
- **`lib/`**: Central brain for formulas and typescript definitions.
   - `calculations.ts`: Pure execution functions deriving mathematical outcomes safely.
   - `constants.ts`: Complete MAKAUT grading matrix, letter-colors, and semester credit mappings.
   - `types.ts`: Strict typings enforcing semantic relationships.

---

## ⚙️ Build for Production

This application generates purely static output and requires no Node server. Construct an optimized static bundle easily:

```bash
npm run build
```
Once the `.next` artifacts are compiled, this build can be dragged seamlessly straight into Vercel, Netlify, or standard Web Apps without any modifications regarding secrets or configurations! 

---

<div align="center">
  <sub>Developed for MAKAUT CSE/IT B.Tech Branches • Open Source Initiative</sub>
</div>
