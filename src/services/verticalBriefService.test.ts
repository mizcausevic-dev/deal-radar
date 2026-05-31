import { describe, expect, it } from "vitest";
import { boardAngles, investmentCases, payload, pipelineLane, riskMap, summary, timingSignals, verification } from "./verticalBriefService.js";

describe("deal radar service", () => {
  it("returns an executive summary", () => {
    expect(summary().opportunities).toBeGreaterThan(0);
  });

  it("returns the pipeline lane", () => {
    expect(pipelineLane()[0]?.accountName).toBeTruthy();
  });

  it("returns the timing signals map", () => {
    expect(timingSignals()[0]?.decisionWindow).toBeTruthy();
  });

  it("returns board angles", () => {
    expect(boardAngles()[0]?.boardAngle).toBeTruthy();
  });

  it("returns investment cases", () => {
    expect(investmentCases()[0]?.savingsSignalUsd).toBeGreaterThan(0);
  });

  it("returns the risk map", () => {
    expect(riskMap().length).toBeGreaterThan(0);
  });

  it("returns verification notes", () => {
    expect(verification().length).toBeGreaterThan(0);
    expect(payload().verification.length).toBeGreaterThan(0);
  });
});
