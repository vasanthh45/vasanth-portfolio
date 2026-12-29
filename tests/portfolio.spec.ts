import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test.use({ channel: "chrome", reducedMotion: "reduce" });
test("Editorial portfolio", async ({ page, context }) => {
  test.setTimeout(150000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (entry) => {
    if (entry.type() === "error") errors.push(entry.text());
  });
  const url = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3010";
  await page.goto(url);
  await expect(page).toHaveTitle("Vasanth P | Software Engineer — Python & AI");
  await expect(page.locator("#home")).toContainText("Software Engineer | Python & AI");
  await expect(page.locator("article h3")).toHaveText(["JARVIS", "SupportLens"]);
  await expect(page.locator("a[href^='tel:']")).toHaveCount(1);
  await expect(page.locator("#contact a[href^='tel:']")).toHaveAttribute("href", "tel:+916380269037");
  await expect(page.locator("#contact a[href^='mailto:']")).toHaveAttribute("href", "mailto:vasanthprabhu24@gmail.com");
  await expect(page.locator("#contact a[href*='linkedin.com']")).toHaveAttribute("href", "https://www.linkedin.com/in/vasanth-cse/");
  await expect(page.locator("#contact a[href*='github.com']")).toHaveAttribute("href", "https://github.com/vasanthh45");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const image of await page.locator("main img:visible").all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((el) => (el as HTMLImageElement).decode());
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: "test-results/" + width + ".png",
      fullPage: true,
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    for (const section of [
      "Work",
      "About",
      "Experience",
      "Skills",
      "Contact",
      "Home",
    ]) {
      if (width < 741) await page.getByLabel("Toggle navigation").click();
      await page.locator(".links").getByText(section, { exact: true }).click();
      expect(
        await page
          .locator("#" + section.toLowerCase())
          .evaluate((el) => el.getBoundingClientRect().top),
      ).toBeGreaterThanOrEqual(60);
    }
  }
  await expect(page.locator("article")).toHaveCount(2);
  for (const article of await page.locator("article").all()) {
    await article.locator("summary").press("Enter");
    for (const button of await article.locator(".flow button").all()) {
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
    }
    for (const button of await article
      .locator("figure .choices button")
      .all()) {
      await button.click();
      await article
        .locator(".preview img")
        .evaluate((el) => (el as HTMLImageElement).decode());
    }
    await article.locator(".preview").press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
  }
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.getByLabel("Copy email").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "vasanthprabhu24@gmail.com",
  );
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  console.log(
    "axe",
    audit.passes.length,
    audit.violations.map((v) => [v.id, v.nodes[0].html]),
    "errors",
    errors,
  );
  expect(audit.violations).toHaveLength(0);
  expect(errors).toEqual([]);
});
