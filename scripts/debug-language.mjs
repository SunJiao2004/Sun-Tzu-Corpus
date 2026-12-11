import { chromium } from "playwright";

const browser = await chromium.launch({
  headless: true,
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({ viewport: { width: 1100, height: 800 } });
const errors = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("pageerror", (error) => errors.push(error.message));

await page.goto("http://127.0.0.1:8765/index.html", {
  waitUntil: "networkidle",
});
const before = {
  htmlLang: await page.locator("html").getAttribute("lang"),
  buttonCount: await page.locator("[data-lang]").count(),
  traditionalText: await page
    .locator('[data-lang="zh-Hant"]')
    .innerText()
    .catch(() => null),
  title: await page.locator(".hero h1").innerText(),
};

await page.locator('[data-lang="zh-Hant"]').click();
await page.waitForTimeout(500);

const after = {
  htmlLang: await page.locator("html").getAttribute("lang"),
  url: page.url(),
  title: await page.locator(".hero h1").innerText(),
  nav: await page.locator('[data-i18n="navExplore"]').innerText(),
  pressed: await page
    .locator('[data-lang="zh-Hant"]')
    .getAttribute("aria-pressed"),
  errors,
};

console.log(JSON.stringify({ before, after }, null, 2));
await browser.close();
