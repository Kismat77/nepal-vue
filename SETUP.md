# NepalVue — Setup Guide

Complete steps to reproduce this project from scratch.

---

## Prerequisites

```bash
# Vite 8 requires Node 20.19+. Use nvm to switch.
nvm install 24
nvm use 24
node --version  # should show v24.x
```

---

## 1. Create Project

```bash
npm create vite@latest nepal-vue -- --template react-ts
cd nepal-vue
npm install
```

---

## 2. Install Tailwind CSS v4

```bash
npm install tailwindcss @tailwindcss/vite
```

---

## 3. Update `vite.config.ts`

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

---

## 4. Replace `src/index.css`

No config file needed with Tailwind v4. Use `@theme` block for design tokens.

```css
@import "tailwindcss";

@theme {
  --color-gray-900: #1b1916;
  --color-gray-700: #54504c;
  --color-gray-600: #726e6a;
  --color-gray-500: #918d89;
  --color-gray-200: #e8e7e5;
  --color-gray-100: #f8f7f6;
  --color-gray-0: #ffffff;
  --color-yellow: #ffda07;
  --color-teal: #1c5358;

  --font-family-body: 'Hanken Grotesk', sans-serif;
  --font-family-title: 'Hanken Grotesk', sans-serif;
  --font-family-nav: 'DM Sans', sans-serif;
}
```

---

## 5. Add Google Fonts to `index.html`

Add inside `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;700&family=DM+Sans:wght@500&display=swap" rel="stylesheet">
```

---

## 6. Remove Vite Boilerplate

Delete these files:

```
src/App.css
src/assets/react.svg
public/vite.svg
```

---

## 7. Download Figma Assets

Save all images to `src/assets/images/` as `.webp` files.

**Hero images (7):**
- `hero-mustang.webp`
- `hero-muktinath.webp`
- `hero-annapurna.webp`
- `hero-rara.webp`
- `hero-pokhara.webp`
- `hero-kathmandu.webp`
- `hero-lumbini.webp`

**Blog images (4):**
- `blog-annapurna-circuit.webp`
- `blog-kathmandu-history.webp`
- `blog-packing-himalaya.webp`
- `blog-chitwan-rhino.webp`

> Figma CDN URLs expire in 7 days. Always save assets locally — never use Figma URLs directly in code.

To export from Figma manually: right-click layer → Export → WebP.

---

## 8. Create Components

Create these files in `src/components/`:

| File | Section |
|------|---------|
| `TopBar.tsx` | Top announcement bar |
| `Nav.tsx` | Navigation header |
| `HeroSection.tsx` | Hero + destination image strip |
| `JourneysSection.tsx` | Journey type cards |
| `SeasonalSection.tsx` | Seasonal highlights |
| `BlogSection.tsx` | Blog post cards |
| `WhereByMonthSection.tsx` | Month-by-month guide |
| `SeasonComparisonSection.tsx` | Season comparison table |
| `TripsSection.tsx` | Guided trip cards |
| `InstagramSection.tsx` | Instagram feed |
| `EssentialsSection.tsx` | Travel essentials cards |
| `NewsletterSection.tsx` | Newsletter signup |
| `SiteFooter.tsx` | Footer with links |

All components use **Tailwind utility classes only** — no separate `.css` files.

---

## 9. Wire Up `src/App.tsx`

```tsx
import './index.css'
import TopBar from './components/TopBar'
import Nav from './components/Nav'
import HeroSection from './components/HeroSection'
import JourneysSection from './components/JourneysSection'
import SeasonalSection from './components/SeasonalSection'
import BlogSection from './components/BlogSection'
import WhereByMonthSection from './components/WhereByMonthSection'
import SeasonComparisonSection from './components/SeasonComparisonSection'
import TripsSection from './components/TripsSection'
import InstagramSection from './components/InstagramSection'
import EssentialsSection from './components/EssentialsSection'
import NewsletterSection from './components/NewsletterSection'
import SiteFooter from './components/SiteFooter'

function App() {
  return (
    <>
      <header>
        <TopBar />
        <Nav />
      </header>
      <main>
        <HeroSection />
        <JourneysSection />
        <SeasonalSection />
        <BlogSection />
        <WhereByMonthSection />
        <SeasonComparisonSection />
        <TripsSection />
        <InstagramSection />
        <EssentialsSection />
        <NewsletterSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
```

---

## 10. Git Setup

**Must run `git init` inside the project folder** — not in home directory.

```bash
cd /path/to/nepal-vue   # be inside the project
git init
git add .
git commit -m "feat: bootstrap NepalVue landing page"
```

---

## 11. Run Dev Server

```bash
nvm use 24      # always do this first — wrong Node version breaks Vite 8
npm run dev
```

---

## Common Commands

```bash
npm run dev       # start dev server (localhost:5173)
npm run build     # production build (requires nvm use 24)
npm run lint      # run ESLint
npm run preview   # preview production build locally
```

---

## Key Gotchas

| Problem | Fix |
|---------|-----|
| `npm run dev` fails with engine error | Run `nvm use 24` first |
| Git tracks home directory files | `git init` must be inside project folder |
| Figma images broken after 7 days | Save images locally, never use Figma CDN URLs in code |
| Tailwind classes not applying | Check `@import "tailwindcss"` is first line in `index.css` |
| Custom colors not working | Define them in `@theme {}` block in `index.css` |

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19 | UI framework |
| TypeScript | 6 | Type safety |
| Vite | 8 | Dev server + bundler |
| Tailwind CSS | 4 | Styling |
| @tailwindcss/vite | latest | Vite plugin for Tailwind v4 |

---

## Figma Source

Design file: `https://www.figma.com/design/MIVLHE3QP2aYpqENclreFR/NepalVue`
Root node: `14175-8821`
