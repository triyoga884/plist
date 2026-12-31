# SCHALE Roster — Blue Archive Student Showcase

![Server](https://img.shields.io/badge/Server-Blue%20Archive%20EN%20(Global)-128AFA?style=flat-square)
![Students Recorded](https://img.shields.io/badge/Students%20Owned-232%20%2F%20272%20(85.3%25)-2B3E5A?style=flat-square)
![Limited Recorded](https://img.shields.io/badge/Limited%20Owned-44%20%2F%2058%20(75.9%25)-EC4899?style=flat-square)

A static, client-side **Blue Archive Global (`BA EN`)** student roster and showcase web application built with React, TypeScript, Vite, and Tailwind CSS. Designed with zero backend API or database dependencies—all student entries, JSON exports, and official artwork live directly in the repository.

---

## Roster Progress (`BA EN`)

| Metric | Owned | BA EN Total | Progress |
| :--- | :---: | :---: | :---: |
| **All Students** | **232** *(+40 unowned)* | 272 | `85.3%` |
| **Limited Students** *(Unique + Anniversary Fest)* | **44** *(+14 unowned)* | 58 | `75.9%` |

- **Region / Server:** Blue Archive Global (**BA EN**)
- **Roster Coverage:** Complete BA EN roster (`232` owned + `40` unowned = `272` total)
- **Latest Owned Student Added:** **Airi**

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
