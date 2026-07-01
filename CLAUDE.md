# NepalVue — CLAUDE.md

## Project Overview

Nepal travel and tourism website. Helps visitors discover destinations, plan trips by season, browse guided tours, and read travel guides.

Figma source: https://www.figma.com/design/MIVLHE3QP2aYpqENclreFR/NepalVue?node-id=14175-8821&m=dev

## Tech Stack

- **Runtime**: React 19
- **Language**: TypeScript 6
- **Bundler**: Vite 8
- **Styling**: CSS (plain, co-located per component)
- **Linting**: ESLint + typescript-eslint

## Dev Commands

```bash
npm run dev       # start dev server
npm run build     # tsc + vite build
npm run lint      # eslint
npm run preview   # preview production build
```

## Project Structure

```
src/
  App.tsx           # root component, page assembly
  main.tsx          # ReactDOM entry
  index.css         # global reset + base styles
  components/       # reusable UI components
    ui/             # atoms: Button, Tag, Tab, etc.
    layout/         # Nav, Footer, Container
    sections/       # page sections (one file per section)
  assets/           # images, svgs
public/
  favicon.svg
```

## Architecture

- One component per file
- Section components in `src/components/sections/` — named after Figma section names
- UI atoms in `src/components/ui/`
- No state management library — React local state only
- No routing yet — single landing page

## Coding Conventions

- Functional components only, no class components
- Props typed inline with TypeScript interfaces
- CSS files co-located with component (`ComponentName.css` next to `ComponentName.tsx`)
- No CSS-in-JS, no Tailwind
- Import order: React → external → internal → styles
- File names: PascalCase for components, camelCase for utils

## Icon Library

Phosphor Icons (to be installed: `@phosphor-icons/react`). Icons used in design:
- `CaretDown`, `CaretRight`, `MagnifyingGlass`
- `Clock`, `CalendarBlank`, `ArrowsOutSimple`
- `FileText`, `ShieldCheck`, `Bus`, `Heartbeat`, `WifiHigh`
- `Heart`, `ChatCircle`, `Repeat`
- `InstagramLogo`, `YoutubeLogo`

## Layout Constants

- Canvas width: 1440px
- Content max-width: 1280px
- Side margins: 80px
- Card widths: 302px (4-col grid), 237px (5-col), 303.5px (4-col destinations)
- Card gaps: 24px standard

## Design System Notes

- Month filter tabs and category tabs share same Tab/indicator pattern
- "View All" buttons are consistent across all sections
- BlogCard and TripCard share similar image+content structure but differ in content fields
- Image containers are always rounded rectangles (border-radius to confirm in Figma)

## Key Components to Build

| Component | Figma Frame | Notes |
|-----------|-------------|-------|
| `Nav` | 14175:9407 | Instance — inspect for structure |
| `Button` | 14175:8838 | Multiple variants (primary, ghost, icon-only) |
| `BlogCard` | 14175:8964 | Image + tag + title + read time |
| `TripCard` | 14175:9123 (Trips) | Image + region tag + difficulty + waypoints + price |
| `Tab` | 14175:8889 | Label + active indicator underline |
| `MonthItem` | 14175:9011 | Month label + indicator |
| `EssentialCard` | 14175:9209 | Icon + subtitle + paragraph + link |
| `InstagramCard` | 14175:9141 | Photo + heart/comment/repost counts |
| `SiteFooter` | 14175:9269 | Logo + social + 6 link columns + legal bar |
