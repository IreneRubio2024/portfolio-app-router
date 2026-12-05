import { test, expect } from "@playwright/test";

test.describe("Tech stack marquee", () => {
  test("pause button toggles aria-pressed and its own label", async ({
    page,
  }) => {
    await page.goto("/");

    const pauseButton = page.getByRole("button", { name: /pause animation/i });
    await expect(pauseButton).toHaveAttribute("aria-pressed", "false");

    await pauseButton.click();

    const playButton = page.getByRole("button", { name: /play animation/i });
    await expect(playButton).toHaveAttribute("aria-pressed", "true");
  });

  test("renders a static list instead of the marquee when reduced motion is requested", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    // The animated rows are marked aria-hidden and only exist when motion
    // is allowed; with reduced motion the component swaps to a plain,
    // non-animated flex list instead — so the pause/play control (which
    // only makes sense for the marquee) should not be present at all.
    await expect(
      page.getByRole("button", { name: /(pause|play) animation/i }),
    ).toHaveCount(0);

    // The skill names should still be readable in the static layout. Skip
    // past the first match, which is the always-present sr-only <li> list
    // used for screen readers even when the marquee is running.
    await expect(page.getByText("React", { exact: true }).last()).toBeVisible();
  });
});
