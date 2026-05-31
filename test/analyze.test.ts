import { describe, expect, it } from "vitest";
import { analyze } from "../src/analyze.js";
import { sampleDealRadar } from "../src/data/sampleVerticalBrief.js";

describe("analyze", () => {
  it("returns the expected opportunity count", () => {
    const report = analyze(sampleDealRadar, { now: "2026-05-31T18:00:00Z" });
    expect(report.opportunities).toBe(8);
  });

  it("computes positive urgency and readiness", () => {
    const report = analyze(sampleDealRadar, { now: "2026-05-31T18:00:00Z" });
    expect(report.averageUrgency).toBeGreaterThanOrEqual(60);
    expect(report.averageReadiness).toBeGreaterThanOrEqual(60);
  });

  it("counts near-term windows and stale signals", () => {
    const report = analyze(sampleDealRadar, { now: "2026-05-31T18:00:00Z" });
    expect(report.nearTermWindows).toBeGreaterThanOrEqual(1);
    expect(report.staleSignals).toBeGreaterThanOrEqual(1);
  });

  it("emits timing and readiness findings", () => {
    const report = analyze(sampleDealRadar, { now: "2026-05-31T18:00:00Z" });
    expect(report.findingsList.some((finding) => finding.code === "high-urgency")).toBe(true);
    expect(report.findingsList.some((finding) => finding.code === "weak-readiness" || finding.code === "stale-signal")).toBe(true);
  });

  it("rolls up savings and expansion signals", () => {
    const report = analyze(sampleDealRadar, { now: "2026-05-31T18:00:00Z" });
    expect(report.savingsSignalUsd).toBeGreaterThan(0);
    expect(report.expansionSignalUsd).toBeGreaterThan(0);
  });
});
