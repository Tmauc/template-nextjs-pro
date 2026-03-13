import { expect, test } from "@playwright/test";

test("switches locales while preserving the current route", async ({ page }) => {
  await page.goto("/features");

  await expect(page).toHaveURL(/\/features$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1, name: "Features" })).toBeVisible();

  await page.getByRole("button", { name: /EN/ }).click();
  await page.getByRole("option", { name: "Français" }).click();

  await expect(page).toHaveURL(/\/fr\/features$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1, name: "Fonctionnalités" })).toBeVisible();

  await page.getByRole("button", { name: /FR/ }).click();
  await page.getByRole("option", { name: "English" }).click();

  await expect(page).toHaveURL(/\/features$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1, name: "Features" })).toBeVisible();
});
