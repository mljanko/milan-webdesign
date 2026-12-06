import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("package, optional budget and all concept request paths", async ({ page }) => {
  for (const [param, label] of [["starter", "Starter Website"], ["business", "Business Website"], ["premium", "Premium Website"]]) {
    await page.goto(`/kontakt?paket=${param}`);
    await expect(page.getByLabel("Gewünschtes Paket")).toHaveValue(label);
    await expect(page.getByLabel("Budget (optional)")).toHaveValue("");
    await page.getByLabel("Budget (optional)").selectOption("Bis CHF 1'500");
    await page.getByLabel("Gewünschtes Paket").selectOption("Individuelle Anfrage");
    await expect(page.getByLabel("Budget (optional)")).toHaveValue("Bis CHF 1'500");
  }
  for (const id of ["handwerk", "garage", "gartenbau"]) {
    await page.goto("/referenzen");
    await page.locator(`a[href*="referenz=${id}"]`).click();
    await expect(page.getByLabel("Ihr Interesse am Konzept")).toHaveValue(id);
    await page.getByLabel("Ihr Interesse am Konzept").selectOption("");
    await expect(page.getByLabel("Ihr Interesse am Konzept")).toHaveValue("");
  }
});

test("accessible validation, recovery and success without real submission", async ({ page }) => {
  await page.goto("/kontakt?paket=business&referenz=gartenbau");
  let attempts = 0;
  await page.route("**/api/contact", async (route) => {
    attempts++;
    const data = route.request().postDataJSON();
    expect(data.budget).toBe("");
    expect(data.referenz).toBe("gartenbau");
    await route.fulfill({ status: attempts === 1 ? 502 : 200, json: attempts === 1 ? { error: "Kontrollierter Fehler: Bitte erneut versuchen." } : { ok: true } });
  });
  await page.getByRole("button", { name: "Anfrage senden", exact: true }).click();
  await expect(page.getByLabel("Name", { exact: false }).first()).toBeFocused();
  await expect(page.locator("#email")).toHaveAttribute("aria-invalid", "true");
  expect(attempts).toBe(0);
  await page.locator("#name").fill("Testperson");
  await page.locator("#email").fill("test@example.com");
  await page.locator("#nachricht").fill("Nur simulierte Anfrage, kein Versand.");
  await page.getByRole("button", { name: "Anfrage senden", exact: true }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Kontrollierter Fehler" })).toBeVisible();
  await expect(page.locator("#nachricht")).toHaveValue("Nur simulierte Anfrage, kein Versand.");
  await page.getByRole("button", { name: "Anfrage senden", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Vielen Dank");
  await expect(page.getByRole("status")).toBeFocused();
});

test("keyboard navigation and mobile escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Zum Hauptinhalt springen" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Menü öffnen" }).click();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("navigation", { name: "Mobile Navigation" }).getByRole("link", { name: "Leistungen", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Menü öffnen" })).toBeFocused();
  await expect(page.getByRole("navigation", { name: "Mobile Navigation" })).toHaveCount(0);
});

for (const width of [320, 390, 1280]) {
  test(`layout and accessibility at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const violations = [];
    for (const path of ["/", "/leistungen", "/preise", "/referenzen", "/ueber-mich", "/kontakt"]) {
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      violations.push(...accessibility.violations.map((v) => ({ path, id: v.id, nodes: v.nodes.map((n) => n.target) })));
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://milan-webdesign.ch${path === "/" ? "" : path}`);
    }
    expect(violations).toEqual([]);
  });
}
