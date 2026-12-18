# SCHALE Roster — Blue Archive Student Showcase

A static, client-side **Blue Archive** student roster and showcase web application built with React, TypeScript, Vite, and Tailwind CSS. Designed with zero backend API or database dependencies—all student entries and assets live directly in the repository.

## Features

- **Interactive Roster Grid**: Browse students with instant search, multi-criteria filtering (including Unique Equipment toggle), and configurable sorting.
- **Student Detail Stage (`/student/:slug`)**:
  - Character stage with a clean-view toggle.
  - Tabbed detail panels: Basic Info, Skills, Equipment, Info, and Profile.
  - Detailed Stats modal.
  - Keyboard navigation (`←` / `→` to switch between students, `Esc` to return to the roster).
- **Light & Dark Theme**: Automatic system theme detection with manual toggle persisted to `localStorage`.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: React Router v7
- **Icons**: Lucide React
- **Package Manager / Runtime**: Bun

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

## Project Structure

```text
├── public/
│   └── images/students/     # Student avatars and portraits (<slug>/avatar.*, portrait.*)
├── src/
│   ├── components/
│   │   ├── common/          # Shared badges, star display, terrain indicators, theme toggle
│   │   ├── detail/          # Character stage, detail tabs, and stats modal
│   │   └── roster/          # Sensei header, filter bar, roster grid, student cards
│   ├── data/
│   │   ├── profile.ts       # Sensei profile metadata
│   │   └── students/        # Static student definitions and roster index
│   ├── hooks/               # Filtering and theme hooks
│   ├── pages/               # RosterPage and StudentDetailPage
│   └── types/               # TypeScript interfaces for student data
└── index.html
```

## Adding a New Student

1. Place the student's `avatar` and `portrait` assets under `public/images/students/<slug>/`.
2. Add the student data object in `src/data/students/`.
3. Export and include it in the `students` array in `src/data/students/index.ts`.
