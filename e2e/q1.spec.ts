import { test, expect } from "@playwright/test";

test("marketplace home links to the equipment catalog", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Make room for more making/ })).toBeVisible();
  await page.goto("/items");
  await expect(page.getByText("Sony A7 III")).toBeVisible();
});

test("search, filter, save, and open a sample listing", async ({ page }) => {
  await page.goto("/items");
  await page.getByLabel("Search equipment").fill("Sony");
  await expect(page.getByRole("link", { name: "Sony A7 III" })).toBeVisible();
  await expect(page.getByText("Canon EOS R")).toHaveCount(0);
  await page.getByLabel("Save Sony A7 III").click();
  await page.getByRole("button", { name: "♡ Saved" }).click();
  await expect(page.getByRole("link", { name: "Sony A7 III" })).toBeVisible();
  await page.getByRole("link", { name: "Sony A7 III" }).click();
  await expect(page.getByRole("heading", { name: "Sony A7 III" })).toBeVisible();
});

test("booking request preview is saved to the local dashboard", async ({ page }) => {
  await page.goto("/items/sony-a7-iii");
  await page.getByLabel("What are you making?").fill("A portrait photo session");
  await page.getByRole("button", { name: "Request to rent" }).click();
  await expect(page.getByText("It has not been sent to an owner.")).toBeVisible();
  await page.getByRole("link", { name: "View dashboard" }).click();
  await expect(page.getByText("Sony A7 III", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Saved in demo")).toBeVisible();
});

test("owner can save a local listing preview", async ({ page }) => {
  await page.goto("/listings/new");
  await page.getByLabel("What are you sharing?").fill("My field recorder");
  await page.getByLabel("Neighborhood").fill("Dhanmondi, Dhaka");
  await page.getByLabel("A few words about it").fill("A portable recorder with two microphones.");
  await page.getByLabel("Daily rental price").fill("900");
  await page.getByRole("button", { name: "Preview my listing" }).click();
  await expect(page.getByText("DEMO LISTING PREVIEW SAVED")).toBeVisible();
  await page.getByRole("link", { name: "See your dashboard" }).click();
  await page.getByRole("button", { name: "Gear I share" }).click();
  await expect(page.getByText("My field recorder")).toBeVisible();
});

test("mobile navigation opens and reaches the dashboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "My dashboard" }).click();
  await expect(page.getByRole("heading", { name: /Good to see you/ })).toBeVisible();
});

test("admin preview filters and reviews sample tasks locally", async ({ page }) => {
  await page.goto("/admin/work-list");
  await page.getByRole("button", { name: "Payment issue" }).click();
  await expect(page.getByText("Booking BR-2026-104281")).toBeVisible();
  await expect(page.getByText("Sony A7 III · Karim H.")).toHaveCount(0);
  await page.getByRole("button", { name: "Mark reviewed" }).click();
  await expect(page.getByText("Reviewed (demo)")).toBeVisible();
});
