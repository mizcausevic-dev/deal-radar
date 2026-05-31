import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";

describe("deal-radar app", () => {
  it("serves the HTML routes", async () => {
    const htmlRoutes = ["/", "/pipeline-lane", "/timing-signals", "/board-angles", "/investment-cases", "/verification", "/docs"];

    for (const route of htmlRoutes) {
      const response = await request(createApp()).get(route);
      expect(response.status).toBe(200);
      expect(response.headers["content-type"]).toMatch(/html/);
    }
  });

  it("serves the JSON routes", async () => {
    const jsonRoutes = [
      "/api/dashboard/summary",
      "/api/pipeline-lane",
      "/api/timing-signals",
      "/api/board-angles",
      "/api/investment-cases",
      "/api/risk-map",
      "/api/verification",
      "/api/sample",
      "/api/payload"
    ];

    for (const route of jsonRoutes) {
      const response = await request(createApp()).get(route);
      expect(response.status).toBe(200);
    }
  });
});
