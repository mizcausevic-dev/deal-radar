import type { DealRadarReport } from "./types.js";

export function formatSummary(report: DealRadarReport) {
  return [
    `generatedAt: ${report.generatedAt}`,
    `opportunities: ${report.opportunities}`,
    `averageUrgency: ${report.averageUrgency}`,
    `averageReadiness: ${report.averageReadiness}`,
    `nearTermWindows: ${report.nearTermWindows}`,
    `staleSignals: ${report.staleSignals}`,
    `savingsSignalUsd: ${report.savingsSignalUsd}`,
    `expansionSignalUsd: ${report.expansionSignalUsd}`,
    `findings: ${report.findingsList.length}`,
    `ok: ${report.ok}`
  ].join("\n");
}

export function formatJson(report: DealRadarReport) {
  return JSON.stringify(report, null, 2);
}
