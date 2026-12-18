import { test, expect } from "@playwright/test";
import en from "../messages/en/messages.json";
import zh from "../messages/zh-CN/messages.json";
import { mkdir } from "node:fs/promises";

for (const locale of ["en", "zh"] as const) {
  test(`A4 pack account condition is visible before a download ${locale}`, async ({ page }) => {
    const m = locale === "en" ? en : zh;
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}/actors/tang-yunqiu`);
    const note = page.locator("[data-download-account]").first();
    await expect(note).toHaveText(m["downloads.accountRequired"]);
    await note.scrollIntoViewIfNeeded();
    await expect(note).toBeInViewport();
    await mkdir(".devspace-reports/next-stage/a4", { recursive: true });
    await page.screenshot({
      path: `.devspace-reports/next-stage/a4/account-condition-${locale}.png`,
    });
  });
  test(`A4 project copy uses concrete references rather than a model guarantee ${locale}`, async ({
    page,
  }) => {
    const m = locale === "en" ? en : zh;
    await page.goto(`/${locale}/studio`);
    await expect(page.getByText(m["studio.beliefs.0.body"], { exact: true })).toBeVisible();
    await expect(page.getByText(m["studio.beliefs.1.body"], { exact: true })).toBeVisible();
  });
}
test("only native languages are offered and switching retains page state", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/en/cast?a=tang-yunqiu#credit");
  await page.locator(".game-ui-language-trigger").filter({ visible: true }).click();
  const options = page.getByRole("menuitemradio");
  await expect(options).toHaveCount(2);
  await expect(options.filter({ hasText: "English" })).toHaveCount(1);
  await expect(options.filter({ hasText: "中文" })).toHaveCount(1);
  await mkdir(".devspace-reports/party-no-mt", { recursive: true });
  await page.screenshot({
    path: ".devspace-reports/party-no-mt/language-desktop-1280.png",
    animations: "disabled",
  });
  await page.getByRole("menuitemradio", { name: /中文/ }).click();
  await expect(page).toHaveURL(/\/zh\/cast\?a=tang-yunqiu#credit$/);
  expect(context.pages()).toHaveLength(1);
});
