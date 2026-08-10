import { representativeRoutes } from "@corporate/test-utils";
import { validateRouting } from "@vercel/microfrontends/next/testing";
import { describe, expect, it } from "vitest";

describe("microfrontend routing", () => {
  it("assigns representative paths to the expected application", () => {
    expect(() =>
      validateRouting("./microfrontends.json", {
        "corporate-poc-web": [...representativeRoutes.web],
        "corporate-poc-careers": [...representativeRoutes.careers]
      })
    ).not.toThrow();
  });
});
