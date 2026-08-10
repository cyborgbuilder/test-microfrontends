import { describe, expect, it } from "vitest";

import { findJob, jobs } from "../lib/jobs";

describe("job fixtures", () => {
  it("uses unique route identifiers", () => {
    expect(new Set(jobs.map((job) => job.id)).size).toBe(jobs.length);
  });

  it("resolves the representative job detail route", () => {
    expect(findJob("frontend-engineer")?.title).toBe("Frontend Engineer");
  });
});
