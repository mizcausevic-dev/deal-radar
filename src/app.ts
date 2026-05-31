import express from "express";
import {
  renderBoardAngles,
  renderDocs,
  renderInvestmentCases,
  renderOverview,
  renderPipelineLane,
  renderSample,
  renderTimingSignals,
  renderVerification
} from "./services/render.js";
import {
  boardAngles,
  investmentCases,
  payload,
  pipelineLane,
  riskMap,
  summary,
  timingSignals,
  verification
} from "./services/verticalBriefService.js";

export function createApp() {
  const app = express();

  app.get("/", (_req, res) => res.type("html").send(renderOverview()));
  app.get("/pipeline-lane", (_req, res) => res.type("html").send(renderPipelineLane()));
  app.get("/timing-signals", (_req, res) => res.type("html").send(renderTimingSignals()));
  app.get("/board-angles", (_req, res) => res.type("html").send(renderBoardAngles()));
  app.get("/investment-cases", (_req, res) => res.type("html").send(renderInvestmentCases()));
  app.get("/verification", (_req, res) => res.type("html").send(renderVerification()));
  app.get("/docs", (_req, res) => res.type("html").send(renderDocs()));

  app.get("/api/dashboard/summary", (_req, res) => res.json(summary()));
  app.get("/api/pipeline-lane", (_req, res) => res.json(pipelineLane()));
  app.get("/api/timing-signals", (_req, res) => res.json(timingSignals()));
  app.get("/api/board-angles", (_req, res) => res.json(boardAngles()));
  app.get("/api/investment-cases", (_req, res) => res.json(investmentCases()));
  app.get("/api/risk-map", (_req, res) => res.json(riskMap()));
  app.get("/api/verification", (_req, res) => res.json(verification()));
  app.get("/api/sample", (_req, res) => res.type("application/json").send(renderSample()));
  app.get("/api/payload", (_req, res) => res.json(payload()));

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT ?? "3000");
  createApp().listen(port, () => {
    console.log(`deal-radar listening on http://127.0.0.1:${port}`);
  });
}
