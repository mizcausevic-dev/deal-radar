# Architecture

Deal Radar is a static-friendly TypeScript market-intelligence layer for the Kinetic Gain executive-intelligence estate.

- `src/analyze.ts` computes urgency, readiness, timing-window, savings, expansion, and finding rollups.
- `src/services/verticalBriefService.ts` exposes the radar-safe data packets used by both the app and prerender step.
- `src/services/render.ts` renders the static HTML routes.
- `scripts/prerender.ts` emits the GitHub Pages payload and machine-readable JSON snapshots.
- `scripts/render_readme_assets.ps1` generates the README proof images.
