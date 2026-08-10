import { expect, test } from "@playwright/test";

test("routes between independently owned applications", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("main")).toHaveAttribute(
    "data-mfe-owner",
    "corporate-poc-web"
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "One company"
  );

  await page.getByRole("link", { name: "Careers", exact: true }).click();
  await expect(page).toHaveURL(/\/careers$/);
  await expect(page.locator("main")).toHaveAttribute(
    "data-mfe-owner",
    "corporate-poc-careers"
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Do work"
  );

  await page.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("main")).toHaveAttribute(
    "data-mfe-owner",
    "corporate-poc-web"
  );
});

test("preserves agreed browser state across an application boundary", async ({
  page
}) => {
  await page.goto("/");

  await page.getByRole("button", { name: /Consent:/ }).click();
  await page.getByRole("button", { name: /Contrast:/ }).click();
  await expect(page.getByRole("button", { name: "Consent: accepted" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Contrast: high" })).toBeVisible();

  await page.getByRole("link", { name: "Careers" }).first().click();
  await expect(page.getByRole("button", { name: "Consent: accepted" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Contrast: high" })).toBeVisible();
});

test("serves app-owned APIs, assets, and error boundaries", async ({
  page,
  request
}) => {
  const webHealth = await request.get("/api/web/health");
  const careersHealth = await request.get("/api/careers/health");
  const webAsset = await request.get("/web-assets/web-mark.svg");
  const careersAsset = await request.get("/careers-assets/careers-mark.svg");

  await expect(webHealth).toBeOK();
  await expect(webHealth.json()).resolves.toMatchObject({
    application: "corporate-poc-web"
  });
  await expect(careersHealth).toBeOK();
  await expect(careersHealth.json()).resolves.toMatchObject({
    application: "corporate-poc-careers"
  });
  await expect(webAsset).toBeOK();
  await expect(careersAsset).toBeOK();

  await page.goto("/careers/jobs/does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "That role"
  );
  await expect(page.locator("main")).toHaveAttribute(
    "data-mfe-owner",
    "corporate-poc-careers"
  );
});
