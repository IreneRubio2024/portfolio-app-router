import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 800 } }); // force the desktop nav

test.describe("CV modal", () => {
  test("opens from the nav, exposes dialog semantics, and closes with the close button", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /view cv/i }).click();

    const dialog = page.getByRole("dialog", { name: /irene rubio cv/i });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    // Background scroll should be locked while the modal is open.
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

    await expect(
      dialog.getByRole("link", { name: /download/i }),
    ).toHaveAttribute("href", "/Irene_Rubio_CV_EN.pdf");

    await dialog.getByRole("button", { name: /close cv/i }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  });

  test("closes on Escape", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /view cv/i }).click();

    const dialog = page.getByRole("dialog", { name: /irene rubio cv/i });
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});
