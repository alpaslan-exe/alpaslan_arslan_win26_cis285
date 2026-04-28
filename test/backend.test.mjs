import assert from "node:assert/strict";
import { describe, it } from "node:test";
import request from "supertest";
import { createApp } from "../server/app.mjs";

describe("backend status endpoint", () => {
  it("reports the connected final exam message", async () => {
    const response = await request(createApp()).get("/api/status").expect(200);

    assert.deepEqual(response.body, {
      connected: true,
      message: "CIS 285 Final Exam"
    });
  });
});
