# ATAI 2026 — "Adopting AI-Augmented Knowledge Work"

Clayton Chancey's talk at All Things AI 2026 (March 24, Durham NC). This repo contains the presentation materials, research/requirements, and the demo tool ("Process // Augment").

## Repo Structure

```
atai2026/
├── presentation/       # ATAI slide deck template, logos, media kit, speaker checklist
├── requirements/       # Speaker submission, conference context, research docs, framework
├── demo/               # "Process // Augment" web app (Vite + React + Tailwind)
└── CLAUDE.md
```

## Demo App (demo/)

The demo app is a Cloudflare Pages app that decomposes a user's business process into cognitive phases using the AI-Augmented Knowledge Work framework and generates Make.com automation blueprints.

### Dev Commands

```bash
cd demo/
npm install          # Install dependencies (first time)
npm run dev          # Start dev server → http://localhost:5173
npm run build        # Production build → demo/dist/
npm run preview      # Preview production build locally
```

### Tech Stack
- Vite + React + TypeScript
- Tailwind CSS v4 (via @tailwindcss/vite plugin)
- Target deployment: Cloudflare Pages + Workers (for API backend)

### Architecture
- **Frontend phases:** Intro → Gather (Q&A) → Decompose (cognitive phases) → Specify (workflow specs) → Build (Make.com blueprint)
- **Backend (TODO):** Cloudflare Workers wrapping Anthropic API for adaptive Q&A and process decomposition, Make.com API for blueprint deployment
- **Current state:** UI shell is built with placeholder/mock data. Claude API and Make.com integrations not yet wired.

## Key Context
- Talk is 30 minutes, Tuesday March 24, 3:15-3:45pm ET, Grand Ballroom 1, AI Users track
- Make.com is sponsoring the talk
- The tool doubles as lead gen for Govincorp
- See requirements/ for full conference context, competitive research, and Make.com MCP findings
