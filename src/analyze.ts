import type { DealRadarExport, DealRadarOpportunity, DealRadarReport, Finding } from "./types.js";

function finding(
  item: DealRadarOpportunity,
  code: Finding["code"],
  severity: Finding["severity"],
  message: string
): Finding {
  return {
    code,
    severity,
    message,
    sector: item.sector,
    accountName: item.accountName
  };
}

function evaluate(item: DealRadarOpportunity): Finding[] {
  const findings: Finding[] = [];

  if (item.evidenceState !== "CURRENT") {
    findings.push(
      finding(
        item,
        "stale-signal",
        item.evidenceState === "MISSING" ? "high" : "medium",
        "Signal freshness is weak, so the opportunity should not be pitched as board-ready until evidence is refreshed."
      )
    );
  }

  if (item.urgencyScore >= 80) {
    findings.push(
      finding(
        item,
        "high-urgency",
        "high",
        "Timing pressure is high enough that leadership should decide whether to pursue or decline this opportunity now."
      )
    );
  }

  if (item.readinessScore < 70) {
    findings.push(
      finding(
        item,
        "weak-readiness",
        "medium",
        "Commercial timing exists, but the operating proof still needs work before the story is strong enough."
      )
    );
  }

  if (item.windowStatus === "NOW") {
    findings.push(
      finding(
        item,
        "board-opportunity",
        "high",
        "This should be part of the next board or investor conversation because the timing window is open now."
      )
    );
  }

  if (item.confidenceScore < 65) {
    findings.push(
      finding(
        item,
        "thin-confidence",
        "low",
        "The opportunity is interesting, but conviction is still too thin for aggressive positioning."
      )
    );
  }

  return findings;
}

export function analyze(opportunities: DealRadarOpportunity[], options: { now?: string } = {}): DealRadarReport {
  const generatedAt = options.now ?? new Date().toISOString();
  const findingsList = opportunities.flatMap(evaluate);
  const count = opportunities.length;
  const averageUrgency = Math.round(opportunities.reduce((sum, item) => sum + item.urgencyScore, 0) / count);
  const averageReadiness = Math.round(opportunities.reduce((sum, item) => sum + item.readinessScore, 0) / count);
  const nearTermWindows = opportunities.filter((item) => item.windowStatus === "NOW").length;
  const staleSignals = opportunities.filter((item) => item.evidenceState !== "CURRENT").length;
  const savingsSignalUsd = opportunities.reduce((sum, item) => sum + item.savingsSignalUsd, 0);
  const expansionSignalUsd = opportunities.reduce((sum, item) => sum + item.expansionSignalUsd, 0);
  const highFindings = findingsList.filter((item) => item.severity === "high").length;
  const mediumFindings = findingsList.filter((item) => item.severity === "medium").length;
  const ok = averageReadiness >= 72 && staleSignals <= 2 && nearTermWindows >= 2;
  const penalty = staleSignals * 4 + highFindings * 2 + mediumFindings;

  return {
    generatedAt,
    opportunities: count,
    averageUrgency,
    averageReadiness,
    nearTermWindows,
    staleSignals,
    savingsSignalUsd,
    expansionSignalUsd,
    findingsList,
    ok: ok && penalty < 26
  };
}

export function toExport(opportunities: DealRadarOpportunity[], now?: string): DealRadarExport {
  return {
    generatedAt: now ?? new Date().toISOString(),
    opportunities
  };
}
