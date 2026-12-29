import { test, expect } from "@playwright/test";

test("Karim and Rafi golden path starts at the Bangla homepage", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("সরঞ্জাম ভাড়া")).toBeVisible();
  await page.goto("/items");
  await expect(page.getByText("Sony A7 III")).toBeVisible();
});
