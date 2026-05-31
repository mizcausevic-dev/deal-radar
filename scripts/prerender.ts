import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  renderBoardAngles,
  renderDocs,
  renderInvestmentCases,
  renderOverview,
  renderPipelineLane,
  renderSample,
  renderTimingSignals,
  renderVerification
} from "../src/services/render.js";
import {
  boardAngles,
  investmentCases,
  payload,
  pipelineLane,
  riskMap,
  summary,
  timingSignals,
  verification
} from "../src/services/verticalBriefService.js";

const outDir = path.resolve("site");
async function emit(filePath: string, contents: string) { const target = path.join(outDir, filePath); await mkdir(path.dirname(target), { recursive: true }); await writeFile(target, contents, "utf8"); }
const files: Record<string,string> = {
  "index.html": renderOverview(),
  [path.join("pipeline-lane","index.html")]: renderPipelineLane(),
  [path.join("timing-signals","index.html")]: renderTimingSignals(),
  [path.join("board-angles","index.html")]: renderBoardAngles(),
  [path.join("investment-cases","index.html")]: renderInvestmentCases(),
  [path.join("verification","index.html")]: renderVerification(),
  [path.join("docs","index.html")]: renderDocs(),
  "robots.txt": "User-agent: *\nAllow: /\nSitemap: https://radar.kineticgain.com/sitemap.xml\n",
  "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://radar.kineticgain.com/</loc></url><url><loc>https://radar.kineticgain.com/pipeline-lane/</loc></url><url><loc>https://radar.kineticgain.com/timing-signals/</loc></url><url><loc>https://radar.kineticgain.com/board-angles/</loc></url><url><loc>https://radar.kineticgain.com/investment-cases/</loc></url><url><loc>https://radar.kineticgain.com/verification/</loc></url><url><loc>https://radar.kineticgain.com/docs/</loc></url></urlset>`,
  [path.join("api","dashboard-summary.json")]: JSON.stringify(summary(), null, 2),
  [path.join("api","pipeline-lane.json")]: JSON.stringify(pipelineLane(), null, 2),
  [path.join("api","timing-signals.json")]: JSON.stringify(timingSignals(), null, 2),
  [path.join("api","board-angles.json")]: JSON.stringify(boardAngles(), null, 2),
  [path.join("api","investment-cases.json")]: JSON.stringify(investmentCases(), null, 2),
  [path.join("api","risk-map.json")]: JSON.stringify(riskMap(), null, 2),
  [path.join("api","verification.json")]: JSON.stringify(verification(), null, 2),
  [path.join("api","sample.json")]: renderSample(),
  [path.join("api","payload.json")]: JSON.stringify(payload(), null, 2)
};
for (const [filePath, contents] of Object.entries(files)) { await emit(filePath, contents); }
