# SCHALE Roster — Blue Archive Student Showcase

![Server](https://img.shields.io/badge/Server-Blue%20Archive%20EN%20(Global)-128AFA?style=flat-square)
![Students Recorded](https://img.shields.io/badge/Students%20Recorded-82%20%2F%20286%20(28.7%25)-2B3E5A?style=flat-square)
![Limited Recorded](https://img.shields.io/badge/Limited%20Recorded-18%20%2F%2061%20(29.5%25)-EC4899?style=flat-square)

A static, client-side **Blue Archive Global (`BA EN`)** student roster and showcase web application built with React, TypeScript, Vite, and Tailwind CSS. Designed with zero backend API or database dependencies—all student entries, JSON exports, and official artwork live directly in the repository.

---

## Roster Progress (`BA EN`)

| Metric | Recorded | Wiki Total (EN/JP) | Progress |
| :--- | :---: | :---: | :---: |
| **All Students** | **82** | 286 | `28.7%` |
| **Limited Students** *(Unique + Anniversary Fest)* | **18** | 61 *(45 Unique + 16 Fest)* | `29.5%` |

- **Region / Server:** Blue Archive Global (**BA EN**)
- **Current Range:** `Airi (Band)` → `Juri (Part-Timer)`
- **Latest Student Recorded:** **Juri (Part-Timer)** *(Next batch: letter **K** onward)*

### Recent Updates
- **2026-12-23** — Added simplified JSON export (`public/data/students-simple.json`) with `name`, `isLimited`, and `currentStars`.
- **2026-12-23** — Imported **43 new students** (`Hanae` → `Juri (Part-Timer)`) from Google Drive with official Blue Archive Wiki artwork (`82` total, `18` Limited).
- **2026-12-23** — Added wiki-verified `isLimited` flag, prismatic shimmer border/badge effect, and **`Limited`** homepage filter.
- **2026-12-23** — Imported **16 students** (`Cherino` → `Fuuka (New Year)`), added full `public/data/students.json` export, and configured `netlify.toml`.
- **2026-12-17** — Initialized project, revamped Student Detail UI to match Blue Archive's in-game layout, added Light/Dark theme toggle, and imported first **23 students** (`Airi (Band)` + `Akane` → `Azusa (Swimsuit)`).

---

## Features

- **Interactive Roster Grid (`/`)**: Krooster-style roster with instant search, multi-criteria filtering (Squad, Attack, Defense including Composite, Role, Position, School, Rarity, **UE Unlocked**, and **Limited**), URL query sync, and configurable sorting.
- **Limited Student Highlight**: Prismatic gold-cyan shimmer border, sheen animation, and `LIMITED` sparkle badge on both roster cards and detail stage.
- **In-Game Student Detail Stage (`/student/:slug`)**:
  - Standing student artwork with clean-view HUD toggle, nameplate (Bond, Stars/UE, Level, Squad, Role, Position, ATK/DEF, Terrain mood faces).
  - Attached in-game tabbed panels: **Basic Info**, **Skills**, **Equipment**, and **Profile & Lore**.
  - Accessible **Detailed Stats** modal (all 13 combat attributes + terrain ranks).
  - Keyboard navigation (`←` / `→` to cycle students, `Esc` to return to roster or close modal).
- **Light & Dark Theme**: System preference detection with manual Sun/Moon toggle persisted to `localStorage`.
- **Static JSON Exports**: Full roster at `/data/students.json` and simplified summary at `/data/students-simple.json`.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7
- **Icons:** Lucide React + custom vector SVGs
- **Package Manager / Runtime:** Bun

---

## Getting Started

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Type-check and build for production
bun run build

# Preview production build
bun run preview
```

---

## Project Structure

```text
├── public/
│   ├── data/
│   │   ├── students.json         # Full static JSON array of all recorded students
│   │   └── students-simple.json  # Simplified JSON (name, isLimited, currentStars)
│   └── images/students/          # Official avatars & portraits (<slug>/avatar.png, portrait.png)
├── src/
│   ├── components/
│   │   ├── common/               # SkewBadge, StarDisplay, TypeBadge, TerrainMoodFace, ThemeToggle
│   │   ├── detail/               # CharacterStage, DetailTabs, BasicInfoTab, SkillsTab, EquipmentTab, ProfileTab, DetailedStatsModal
│   │   └── roster/               # SenseiHeader, FilterBar, RosterGrid, StudentCard
│   ├── data/
│   │   ├── profile.ts            # Static Sensei header metadata
│   │   └── students/             # Modular student batch files + master index.ts
│   ├── hooks/                    # useStudentFilters, useTheme
│   ├── pages/                    # RosterPage, StudentDetailPage
│   └── types/                    # TypeScript interfaces (Student, Stats, Skills, Equipment, UE)
├── netlify.toml                  # Netlify build & SPA redirect configuration
└── index.html
```

---

## Branching & Deployment Workflow

- **`dev`**: Active development branch for all roster additions, UI tweaks, and data updates.
- **`master`**: Production branch connected to Netlify—only updated when merging `dev` → `master` for release.

---

## Adding a New Student

1. Place the student's `avatar.png` and `portrait.png` assets under `public/images/students/<slug>/`.
2. Add the student entry in `src/data/students/` and export it in `src/data/students/index.ts`.
3. Sync `public/data/students.json` and `public/data/students-simple.json`, then run `bun run build`.
