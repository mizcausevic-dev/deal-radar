import {
  boardAngles,
  investmentCases,
  payload,
  pipelineLane,
  summary,
  timingSignals,
  verification
} from "./verticalBriefService.js";

function layout(title: string, active: string, body: string) {
  const nav = [
    { href: "/", label: "Overview" },
    { href: "/pipeline-lane", label: "Pipeline Lane" },
    { href: "/timing-signals", label: "Timing Signals" },
    { href: "/board-angles", label: "Board Angles" },
    { href: "/investment-cases", label: "Investment Cases" },
    { href: "/verification", label: "Verification" },
    { href: "/docs", label: "Docs" }
  ];
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>${title}</title><style>
  :root{--bg:#070a0f;--panel:#0b1220;--line:rgba(120,255,170,.18);--line2:rgba(120,255,170,.10);--text:#e9f3ff;--muted:rgba(233,243,255,.72);--muted2:rgba(233,243,255,.55);--good:#37ff8b;--cyan:#19c7ff;--warn:#ffcc66;--bad:#ff5c7a;--shadow:0 18px 60px rgba(0,0,0,.55);--mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--sans:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial}
  *{box-sizing:border-box}body{margin:0;font-family:var(--sans);color:var(--text);background:radial-gradient(1200px 600px at 20% -10%, rgba(55,255,139,.18), transparent 60%),radial-gradient(900px 520px at 90% 0%, rgba(25,199,255,.16), transparent 55%),linear-gradient(180deg,#05070c 0%,#070a0f 35%,#05070c 100%)} .wrap{max-width:1280px;margin:0 auto;padding:24px 22px 80px}
  .topbar{display:flex;justify-content:space-between;gap:14px;border-bottom:1px solid var(--line2);padding-bottom:14px;margin-bottom:22px;font-family:var(--mono);font-size:11px;letter-spacing:.16em;color:var(--muted);text-transform:uppercase}.topbar .left{color:var(--good)}.topbar .right{text-align:right}
  .hero{border-radius:22px;padding:28px;border:1px solid var(--line);border-top:2px solid var(--cyan);background:linear-gradient(180deg, rgba(11,18,32,.95), rgba(8,14,26,.92));box-shadow:var(--shadow)} .hero h1{font-size:54px;line-height:.98;margin:0 0 14px;font-weight:800} .hero p{color:var(--muted);font-size:15px;line-height:1.55;max-width:760px}
  .chiprow,.navrow,.footer-links{display:flex;flex-wrap:wrap;gap:8px}.meta-chip,.navchip{font-family:var(--mono);font-size:11px;color:var(--muted);padding:8px 12px;border-radius:999px;border:1px solid var(--line);background:rgba(6,10,18,.4);text-decoration:none}.navchip.active{color:#071017;background:linear-gradient(135deg,var(--good),var(--cyan));font-weight:700}
  .section{margin-top:34px}.sh{display:flex;justify-content:space-between;gap:14px;padding-bottom:10px;border-bottom:1px solid var(--line2);margin-bottom:14px}.sh h2{margin:0;font-size:24px}.note{font-family:var(--mono);font-size:11px;color:var(--muted2);letter-spacing:.16em;text-transform:uppercase}
  .kpis,.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}@media (max-width:1000px){.kpis,.grid{grid-template-columns:repeat(2,1fr)}}@media (max-width:640px){.kpis,.grid{grid-template-columns:1fr}} .kpi,.card{border:1px solid var(--line);border-radius:14px;padding:16px;background:linear-gradient(180deg, rgba(11,18,32,.85), rgba(8,14,26,.65))}
  .kpi .v{font-family:var(--mono);font-size:26px;color:var(--cyan)}.kpi .lbl{font-family:var(--mono);font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}.kpi .h,.card p{font-size:13px;color:var(--muted);line-height:1.55}
  .card .name{font-family:var(--mono);font-size:11px;color:var(--good);letter-spacing:.18em;text-transform:uppercase}.card h3{margin:8px 0;font-size:20px}.status{font-family:var(--mono);font-size:10px;padding:4px 9px;border-radius:6px;border:1px solid currentColor;display:inline-block}.red{color:var(--bad)}.yellow{color:var(--warn)}.green{color:var(--good)}
  table{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--line);border-radius:14px;overflow:hidden} th,td{padding:13px 14px;text-align:left;font-size:13.5px;vertical-align:top;color:var(--muted)} thead th{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted2);border-bottom:1px solid var(--line);background:rgba(11,18,32,.5)}
  .footer{margin-top:30px;padding-top:14px;border-top:1px dashed var(--line2);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-family:var(--mono);font-size:11px;color:var(--muted2)}
  </style><meta name="description" content="Deal Radar is the outward-looking executive-intelligence surface for timing, board angles, investment cases, and market-ready opportunity signals across Kinetic Gain’s strongest lanes."><meta property="og:type" content="website"><meta property="og:title" content="Deal Radar"><meta property="og:description" content="Timing, readiness, and board-angle surface for AI governance, platform margin, FinTech, biotech, and executive-intelligence opportunities."><meta property="og:url" content="https://radar.kineticgain.com/"><meta property="og:site_name" content="Kinetic Gain"></head><body><div class="wrap"><div class="topbar"><div class="left">Kinetic Gain · Deal Radar</div><div class="right"><div>market-intelligence layer · synthetic sample data only</div><div>timing · readiness · board angle · investment case</div></div></div><section class="hero"><div class="chiprow"><span class="meta-chip">Post-registry market layer</span><span class="meta-chip">Board and investor timing surface</span><span class="meta-chip">Synthetic sample data only</span></div><h1>One outward-looking radar that shows where the next board-ready opportunity is heating up, where savings are strongest, and where to invest attention first.</h1><p>Deal Radar sits after the scorecards, briefs, diligence packs, vertical brief, and governance registry. It helps leadership decide which lanes are commercially timely, which stories are strongest, and what should move into the next board or investor conversation.</p><div class="navrow">${nav.map((link) => `<a class="navchip${active === link.href ? " active" : ""}" href="${link.href}">${link.label}</a>`).join("")}</div></section>${body}<div class="footer"><div>deal-radar · synthetic sample data only</div><div class="footer-links"><a class="meta-chip" href="https://github.com/mizcausevic-dev/">GitHub</a><a class="meta-chip" href="https://www.linkedin.com/in/mirzacausevic/">LinkedIn</a><a class="meta-chip" href="https://kineticgain.com/">Kinetic Gain</a></div></div></div></body></html>`;
}

const sev = (status: string) => status === "red" ? "red" : status === "yellow" ? "yellow" : "green";

export function renderOverview() {
  const s = summary();
  return layout("Deal Radar", "/", `<section class="section"><div class="sh"><h2>Radar Snapshot</h2><div class="note">timing · readiness · savings · expansion</div></div><div class="kpis"><div class="kpi"><div class="v">${s.opportunities}</div><div class="lbl">opportunities</div><div class="h">Priority opportunities currently in the radar.</div></div><div class="kpi"><div class="v">${s.averageUrgency}</div><div class="lbl">average urgency</div><div class="h">How quickly leadership should react.</div></div><div class="kpi"><div class="v">${s.averageReadiness}</div><div class="lbl">average readiness</div><div class="h">How strong the operating proof is today.</div></div><div class="kpi"><div class="v">${s.nearTermWindows}</div><div class="lbl">near-term windows</div><div class="h">Opportunities worth addressing now.</div></div><div class="kpi"><div class="v">$${Math.round(s.savingsSignalUsd/1000)}k</div><div class="lbl">savings signal</div><div class="h">Modeled savings potential across the radar.</div></div><div class="kpi"><div class="v">$${Math.round(s.expansionSignalUsd/1000)}k</div><div class="lbl">expansion signal</div><div class="h">Modeled expansion upside if timing is right.</div></div></div></section><section class="section"><div class="sh"><h2>What the radar resolves</h2><div class="note">where now · why now · what next</div></div><div class="grid"><div class="card"><div class="name">priority</div><h3>Where to point leadership next</h3><p>${s.recommendation}</p></div><div class="card"><div class="name">timing</div><h3>Which stories are warm enough now</h3><p>The radar keeps timing and readiness together, so leadership can tell the difference between a good product and a ripe conversation.</p></div><div class="card"><div class="name">board angle</div><h3>Which opportunity can carry the next memo</h3><p>Board angles stay attached to evidence, confidence, and executive buyer instead of floating as generic positioning claims.</p></div><div class="card"><div class="name">sequence</div><h3>What to investigate first</h3><p>This surface is for prioritization: where can we save, where can we grow, and what story is strongest right now.</p></div></div></section>`);
}

export function renderPipelineLane() {
  return layout("Deal Radar — Pipeline Lane", "/pipeline-lane", `<section class="section"><div class="sh"><h2>Pipeline Lane</h2><div class="note">buyer · urgency · next move</div></div><table><thead><tr><th>Opportunity</th><th>Buyer</th><th>Status</th><th>Urgency</th><th>Readiness</th><th>Trigger</th><th>Next move</th></tr></thead><tbody>${pipelineLane().map((item) => `<tr><td><b>${item.accountName}</b></td><td>${item.executiveBuyer}</td><td><span class="status ${sev(item.status)}">${item.status}</span></td><td>${item.urgencyScore}</td><td>${item.readinessScore}</td><td>${item.trigger}</td><td>${item.nextMove}</td></tr>`).join("")}</tbody></table></section>`);
}

export function renderTimingSignals() {
  return layout("Deal Radar — Timing Signals", "/timing-signals", `<section class="section"><div class="sh"><h2>Timing Signals</h2><div class="note">window · confidence · signals</div></div><table><thead><tr><th>Opportunity</th><th>Window</th><th>Evidence</th><th>Confidence</th><th>Signals</th><th>Relevant surfaces</th></tr></thead><tbody>${timingSignals().map((item) => `<tr><td><b>${item.accountName}</b></td><td>${item.decisionWindow}</td><td>${item.evidenceState}</td><td>${item.confidenceScore}</td><td>${item.companySignals.join(" · ")}</td><td>${item.relevantSurfaces.join("<br />")}</td></tr>`).join("")}</tbody></table></section>`);
}

export function renderBoardAngles() {
  return layout("Deal Radar — Board Angles", "/board-angles", `<section class="section"><div class="sh"><h2>Board Angles</h2><div class="note">story · buyer · urgency</div></div><div class="grid">${boardAngles().map((item) => `<div class="card"><div class="name">${item.executiveBuyer}</div><h3>${item.accountName}</h3><p>${item.boardAngle}</p><p>Urgency ${item.urgencyScore} · Readiness ${item.readinessScore}</p></div>`).join("")}</div></section>`);
}

export function renderInvestmentCases() {
  return layout("Deal Radar — Investment Cases", "/investment-cases", `<section class="section"><div class="sh"><h2>Investment Cases</h2><div class="note">savings · expansion · sequence</div></div><div class="grid">${investmentCases().map((item) => `<div class="card"><div class="name">$${Math.round(item.savingsSignalUsd/1000)}k savings · $${Math.round(item.expansionSignalUsd/1000)}k expansion</div><h3>${item.accountName}</h3><p>${item.nextMove}</p></div>`).join("")}</div></section>`);
}

export function renderVerification() {
  return layout("Deal Radar — Verification", "/verification", `<section class="section"><div class="sh"><h2>Verification</h2><div class="note">radar-safe claims only</div></div><div class="grid">${verification().map((item) => `<div class="card"><div class="name">verification</div><h3>${item}</h3><p>The radar stays bounded to synthetic market and portfolio signals.</p></div>`).join("")}</div></section>`);
}

export function renderDocs() {
  return layout("Deal Radar — Docs", "/docs", `<section class="section"><div class="sh"><h2>Docs</h2><div class="note">cli · apis · market layer</div></div><div class="grid"><div class="card"><div class="name">cli</div><h3>Offline radar generation</h3><p><code>npx deal-radar fixtures/deal-radar.json --format summary</code> renders the same posture the dashboard exposes.</p></div><div class="card"><div class="name">apis</div><h3>Machine-readable payloads</h3><p>Use <code>/api/dashboard/summary</code>, <code>/api/pipeline-lane</code>, <code>/api/timing-signals</code>, and <code>/api/board-angles</code> as the canonical JSON layers.</p></div><div class="card"><div class="name">product role</div><h3>First outward-looking layer after the registry</h3><p>This radar turns the executive-intelligence estate into a prioritization surface for deals, timing, and board conversations.</p></div></div></section>`);
}

export function renderSample() {
  return JSON.stringify(payload().sample, null, 2);
}
