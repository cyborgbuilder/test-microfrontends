import { describe, expect, it } from "vitest";

import { isCareersRoute, representativeRoutes } from "../src/index";

describe("route fixtures", () => {
  it("classifies every careers fixture as careers-owned", () => {
    expect(representativeRoutes.careers.every(isCareersRoute)).toBe(true);
  });

  it("keeps default-app fixtures outside careers ownership", () => {
    expect(representativeRoutes.web.every((path) => !isCareersRoute(path))).toBe(
      true
    );
  });
});
