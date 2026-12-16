import { test, expect } from "../../../fixtures/page-factory";

test.describe("Home page", () => {
  test("should open home page", async ({ homePage, page }) => {
    await homePage.open();

    await expect(page).toHaveURL("https://practicesoftwaretesting.com/");
    await expect(page).toHaveTitle(/Practice Software Testing/);
  });
});
