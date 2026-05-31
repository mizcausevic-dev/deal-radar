# Deal Radar

Market-intelligence surface for timing signals, board angles, investment cases, and board-ready opportunity sequencing across the Kinetic Gain executive-intelligence estate.

- Live: `http://radar.kineticgain.com/`
- Status: `v0.1-shipped`

## What it does

- pipeline lane covering buyer, urgency, readiness, trigger, and next move
- timing-signal view tying confidence and evidence state to relevant live surfaces
- board-angle layer for the story leadership can carry into the next memo
- investment-case view showing modeled savings, expansion upside, and sequence
- reproducible CLI and static site from the same sample opportunity export

## Local run

```powershell
cd deal-radar
npm install
npm run verify
npm run prerender
```

Then open:

- `/`
- `/pipeline-lane`
- `/timing-signals`
- `/board-angles`
- `/investment-cases`
- `/verification`
- `/docs`

## CLI

```powershell
npx deal-radar fixtures/deal-radar.json --format summary
npx deal-radar fixtures/deal-radar-clean.json --format json
```

## Notes

- synthetic sample data only
- board-ready operating semantics, not CRM, investor, or pipeline truth
- footer links point to GitHub, LinkedIn, and Kinetic Gain
