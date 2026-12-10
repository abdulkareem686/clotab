import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/about/our-story",
  "/about/our-mission",
  "/about/our-vision",
  "/about/our-values",
  "/about/our-goals",
  "/about/why-choose-us",
  "/about/our-expertise",
  "/about/our-approach",
  "/about/our-process",
  "/about/meet-our-team",
  "/services",
  "/services/business-website-development",
  "/services/ecommerce-website-development",
  "/services/portfolio-website-development",
  "/services/landing-page-development",
  "/services/custom-website-development",
  "/services/corporate-website-development",
  "/services/educational-website-development",
  "/services/personal-website-development",
  "/services/website-redesign-modernization",
  "/services/website-maintenance-support",
  "/services/web-application-development",
  "/services/responsive-website-development",
  "/work",
  "/work/cobalt-dashboard",
  "/reviews",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

test.describe("routes", () => {
  for (const route of routes) {
    test(`${route} renders without console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(error.message));

      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `status for ${route}`).toBeLessThan(400);
      await expect(page.locator("h1").first()).toBeVisible();

      // Ignore the expected WebGL warning in headless browsers.
      const meaningful = errors.filter(
        (error) => !/webgl|THREE\.WebGLRenderer|Failed to create WebGL/i.test(error),
      );
      expect(meaningful, `console errors on ${route}`).toEqual([]);
    });
  }
});

test("desktop navigation dropdowns open", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "About Us", exact: true }).hover();
  const menu = page.getByRole("link", { name: /Our Story/ }).first();
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(page).toHaveURL(/\/about\/our-story/);
});

test("mobile drawer navigation works", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: /open menu/i }).click();
  await page.getByRole("button", { name: "Services" }).click();
  await expect(page.getByRole("link", { name: /E-commerce Website Development/ })).toBeVisible();
});

test("portfolio filter narrows the grid", async ({ page }) => {
  await page.goto("/work");
  await page.getByRole("tab", { name: "E-commerce" }).click();
  await expect(page).toHaveURL(/category=E-commerce/);
  const cards = page.locator('a[href^="/work/"]');
  await expect(cards).toHaveCount(2);
});

test("FAQ accordion toggles", async ({ page }) => {
  await page.goto("/");
  const faq = page.getByRole("button", { name: /How long does a typical website take/ });
  await faq.scrollIntoViewIfNeeded();
  await expect(faq).toHaveAttribute("aria-expanded", "false");
  await faq.click();
  await expect(faq).toHaveAttribute("aria-expanded", "true");
});

test("contact form rejects an empty submission", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /send inquiry/i }).click();
  await expect(page.getByText(/Please check the highlighted fields/i)).toBeVisible();
  await expect(page.getByText(/has been received/i)).toHaveCount(0);
});

test("contact form shows field-level validation", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Email address").fill("not-an-email");
  await page.getByRole("button", { name: /send inquiry/i }).click();
  await expect(page.getByText(/valid email address/i)).toBeVisible();
});

test("floating chat opens and offers WhatsApp handoff", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /open chat/i }).click();
  const panel = page.getByRole("dialog", { name: /Chat with Clotab/i });
  await expect(panel).toBeVisible();
  await expect(page.getByText(/No live agent connected/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /full inquiry form/i })).toBeVisible();
});

test("404 page offers recovery links", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(page.getByText(/Error 404/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Back to homepage/i })).toBeVisible();
});

test("no horizontal overflow at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});
