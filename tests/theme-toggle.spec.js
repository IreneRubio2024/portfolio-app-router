import { test, expect } from "@playwright/test";

// This is the most architecturally interesting flow in the app: clicking
// the toggle calls a Server Action (app/actions/theme-actions.js) that
// writes a cookie and calls revalidatePath("/"), which makes the Server
// Component (app/page.js) re-render with the new hero on the server.
// There is no client-side state driving which Hero shows — so this test
// is really asserting that the server round-trip works, not just that a
// class toggled in the DOM.

test.use({ viewport: { width: 1280, height: 800 } }); // force the desktop nav

test.describe("Theme toggle (Server Action + cookie)", () => {
  test("switches hero version, persists via cookie, and survives reload", async ({
    page,
    context,
  }) => {
    await page.goto("/");

    // Starts in light/"Editorial" mode by default (no cookie set yet).
    const toggle = page.getByRole("button", { name: /switch to dark mode/i });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveText(/dark mode/i);

    let cookies = await context.cookies();
    expect(cookies.find((c) => c.name === "heroVersion")).toBeUndefined();

    await toggle.click();

    // After the Server Action resolves and revalidatePath re-renders the
    // page, the nav should now offer to switch back to light mode.
    const toggleBack = page.getByRole("button", {
      name: /switch to light mode/i,
    });
    await expect(toggleBack).toBeVisible();
    await expect(toggleBack).toHaveText(/light mode/i);

    cookies = await context.cookies();
    const heroCookie = cookies.find((c) => c.name === "heroVersion");
    expect(heroCookie?.value).toBe("B");

    // A hard reload re-reads the cookie on the server (no client cache
    // involved), so the dark hero should still be the one rendered.
    await page.reload();
    await expect(
      page.getByRole("button", { name: /switch to light mode/i }),
    ).toBeVisible();
  });
});
