import { analyze } from "../analyze.js";
import { sampleDealRadar } from "../data/sampleVerticalBrief.js";

const report = analyze(sampleDealRadar, { now: "2026-05-31T17:25:00Z" });

export function summary() {
  const highFindings = report.findingsList.filter((item) => item.severity === "high").length;
  return {
    opportunities: report.opportunities,
    averageUrgency: report.averageUrgency,
    averageReadiness: report.averageReadiness,
    nearTermWindows: report.nearTermWindows,
    staleSignals: report.staleSignals,
    savingsSignalUsd: report.savingsSignalUsd,
    expansionSignalUsd: report.expansionSignalUsd,
    highFindings,
    recommendation:
      "Lead with AI governance, platform margin, FinTech, and the board-intelligence bundle first; keep biotech as the strongest follow-on vertical."
  };
}

export function pipelineLane() {
  return sampleDealRadar.map((item) => ({
    accountName: item.accountName,
    executiveBuyer: item.executiveBuyer,
    urgencyScore: item.urgencyScore,
    readinessScore: item.readinessScore,
    status: item.windowStatus === "NOW" ? "red" : item.windowStatus === "NEXT" ? "yellow" : "green",
    trigger: item.trigger,
    nextMove: item.nextMove
  }));
}

export function timingSignals() {
  return sampleDealRadar.map((item) => ({
    accountName: item.accountName,
    decisionWindow: item.decisionWindow,
    evidenceState: item.evidenceState,
    confidenceScore: item.confidenceScore,
    companySignals: item.companySignals,
    relevantSurfaces: item.relevantSurfaces
  }));
}

export function boardAngles() {
  return sampleDealRadar.map((item) => ({
    accountName: item.accountName,
    executiveBuyer: item.executiveBuyer,
    boardAngle: item.boardAngle,
    urgencyScore: item.urgencyScore,
    readinessScore: item.readinessScore
  }));
}

export function investmentCases() {
  return sampleDealRadar.map((item) => ({
    accountName: item.accountName,
    savingsSignalUsd: item.savingsSignalUsd,
    expansionSignalUsd: item.expansionSignalUsd,
    nextMove: item.nextMove
  }));
}

export function riskMap() {
  const order = { high: 0, medium: 1, low: 2, info: 3 } as const;
  return report.findingsList.sort((a, b) => order[a.severity] - order[b.severity] || a.code.localeCompare(b.code));
}

export function verification() {
  return [
    "Synthetic opportunity data only - no live prospect, account, or investor pipeline is included.",
    "Urgency, readiness, savings, and expansion values are modeled from the sample opportunity set in this repo.",
    "This surface is read-only and designed to show how the executive-intelligence estate can become a decision-ready radar.",
    "Company signals and relevant surfaces are synthetic decision aids rather than CRM records or audited commercial data.",
    "Every route and packet is reproducible from the included sample export."
  ];
}

export function payload() {
  return {
    generatedAt: report.generatedAt,
    summary: summary(),
    pipelineLane: pipelineLane(),
    timingSignals: timingSignals(),
    boardAngles: boardAngles(),
    investmentCases: investmentCases(),
    riskMap: riskMap(),
    verification: verification(),
    sample: sampleDealRadar
  };
}
