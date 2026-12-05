import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";


test.describe("Home page — Editorial (light) mode", () => {
  test("has no automatically detectable accessibility violations", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual(
      [],
    );
  });
});

test.describe("Home page — Cinematic (dark) mode", () => {
  test.use({

    storageState: {
      cookies: [
        {
          name: "heroVersion",
          value: "B",
          domain: "localhost",
          path: "/",
          httpOnly: false,
          secure: false,
          sameSite: "Lax",
        },
      ],
      origins: [],
    },
  });

  test("has no automatically detectable accessibility violations", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual(
      [],
    );
  });
});

function formatViolations(violations) {
  if (violations.length === 0) return "";
  return violations
    .map(
      (v) =>
        `\n[${v.impact}] ${v.id} — ${v.help}\n  ${v.nodes
          .map((n) => n.target.join(" "))
          .join("\n  ")}`,
    )
    .join("\n");
}
