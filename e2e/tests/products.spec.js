import { expect, test } from "@playwright/test";

test("application loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("home-hero")).toBeVisible();
  await expect(page.getByTestId("navbar")).toBeVisible();
});

test("product listing appears", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("product-card").first()).toBeVisible();
  await expect(page.getByTestId("product-card")).toHaveCount(14);
});

test("product search works", async ({ page }) => {
  await page.goto("/products");
  await page.getByTestId("search-input").fill("sony");
  await page.getByTestId("search-button").click();
  await expect(page.getByTestId("product-card")).toHaveCount(1);
  await expect(page.getByTestId("product-name")).toContainText(/sony/i);
});

// TODO STUDENT TEST: add a product to the cart and assert cart-count updates
// TODO STUDENT TEST: apply WELCOME20 and assert the discount
// TODO STUDENT TEST: complete checkout and land on order confirmation
