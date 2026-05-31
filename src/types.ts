export type MarketSector =
  | "AI_PLATFORM"
  | "CLOUD_IDENTITY"
  | "FINTECH"
  | "BIOTECH_DIAGNOSTICS"
  | "NONPROFIT_FOUNDATION"
  | "PROPTECH"
  | "ROBOTICS"
  | "EXECUTIVE_INTELLIGENCE";

export type EvidenceState = "CURRENT" | "STALE" | "MISSING";
export type WindowStatus = "NOW" | "NEXT" | "WATCH";

export interface DealRadarOpportunity {
  id: string;
  accountName: string;
  sector: MarketSector;
  executiveBuyer: string;
  decisionWindow: string;
  urgencyScore: number;
  readinessScore: number;
  savingsSignalUsd: number;
  expansionSignalUsd: number;
  confidenceScore: number;
  evidenceState: EvidenceState;
  windowStatus: WindowStatus;
  trigger: string;
  boardAngle: string;
  nextMove: string;
  companySignals: string[];
  relevantSurfaces: string[];
}

export interface DealRadarExport {
  generatedAt: string;
  opportunities: DealRadarOpportunity[];
}

export type FindingCode =
  | "stale-signal"
  | "high-urgency"
  | "weak-readiness"
  | "board-opportunity"
  | "thin-confidence";

export interface Finding {
  code: FindingCode;
  severity: "high" | "medium" | "low" | "info";
  message: string;
  sector: MarketSector;
  accountName: string;
}

export interface DealRadarReport {
  generatedAt: string;
  opportunities: number;
  averageUrgency: number;
  averageReadiness: number;
  nearTermWindows: number;
  staleSignals: number;
  savingsSignalUsd: number;
  expansionSignalUsd: number;
  findingsList: Finding[];
  ok: boolean;
}
