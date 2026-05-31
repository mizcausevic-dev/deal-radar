import { readFile } from "node:fs/promises";
import { analyze } from "./analyze.js";
import { formatJson, formatSummary } from "./format.js";
import type { DealRadarOpportunity } from "./types.js";

const [, , filePath = "fixtures/deal-radar.json", format = "--format", output = "summary"] = process.argv;

if (format !== "--format" || !["summary", "json"].includes(output)) {
  console.error("usage: deal-radar <file> --format <summary|json>");
  process.exit(1);
}

const opportunities = JSON.parse(await readFile(filePath, "utf8")) as DealRadarOpportunity[];
const report = analyze(opportunities);
console.log(output === "json" ? formatJson(report) : formatSummary(report));
