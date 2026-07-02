# 🦸 MarvelHub — Ultimate Marvel Universe Explorer

A production-quality Marvel Universe fan app built with React 19, TypeScript, Tailwind CSS, Framer Motion, React Router, TanStack Query, and Zustand.

## ✨ Features

| Section | Details |
|---|---|
| 🏠 **Home** | Cinematic hero, trending characters, featured cards, news ticker, movies, CTA |
| 🦸 **Characters** | 13+ characters — bios, power stats, radar charts, allies/enemies, films |
| 🔍 **Search** | Instant cross-type search, search history, suggestions |
| ⚡ **Power Rankings** | Sortable leaderboard (Overall, STR, INT, SPD, DUR, ENR, CMB), podium top-3 |
| 📊 **Compare** | Head-to-head radar overlay, animated bars, win probability |
| 🎬 **Movies** | 7 MCU films — cast, ratings, revenue, gallery, characters |
| 📺 **TV Shows** | 5 Disney+ series — expandable episode guides, cast |
| 📖 **Comics** | 8 story arcs — covers, writer, artist, reading order |
| 👥 **Teams** | 5 teams — members, history, enemies, missions |
| ⏱️ **Timeline** | Release / chronological order, character filter |
| ❤️ **Favorites** | Persistent favorites for characters, movies, comics |
| 📰 **News** | 6 news items, category filter |
| 🧩 **Quiz** | 5 quiz modes — identity, directors, power, alignment, villains |
| 🌙 **Theme** | Dark / Light toggle, persisted |

## 🚀 Quick Start

```bash
npm install
npm run dev
# → http://localhost:5173
```

## 📁 Structure

```
src/
├── components/layout/   Navbar, Footer, RootLayout
├── components/ui/       Badge, Skeleton, StatBar, EmptyState, PageWrapper
├── components/character/ CharacterCard, CharacterPortrait, RadarChart
├── components/movie/    MovieCard
├── data/                characters, movies, tvShows, content (local mock data)
├── hooks/               useDebounce, useScrollProgress, useIntersectionObserver
├── lib/                 utils (cn, formatDate, getOverallPower…)
├── pages/               16 full pages
├── store/               Zustand with localStorage persist
└── types/               Full TypeScript interfaces
```

## 🛠 Tech Stack

React 19 · TypeScript · Vite 8 · Tailwind CSS 3 · Framer Motion · React Router v7 · TanStack Query · Zustand

## 🎨 Design Tokens

| Token | Value | Use |
|---|---|---|
| `comic` | `#E5332B` | Marvel red, primary CTA |
| `vibranium` | `#6C4CE0` | Links, interactive |
| `gold` | `#F2B705` | Ratings, achievements |
| `void` | `#0A0A10` | Dark bg |
| `steel` | `#8E8EA0` | Muted text |

## 🔑 Optional API Keys

Copy `.env.example` → `.env` to enable live data:

```
VITE_MARVEL_PUBLIC_KEY=...
VITE_TMDB_API_KEY=...
VITE_YOUTUBE_API_KEY=...
VITE_ANTHROPIC_API_KEY=...
```

The app works fully without any keys using its rich local data layer.

## 📦 Build

```bash
npm run build    # → dist/  (~595 kB gzipped)
npm run preview  # Preview production build
```

---

Fan project. Marvel characters and related indicia are trademarks of Marvel Entertainment, LLC.
