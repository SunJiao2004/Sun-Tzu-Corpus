import { chromium } from "playwright";

const browser = await chromium.launch({
  headless: true,
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
const errors = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("pageerror", (error) => errors.push(error.message));

await page.goto(
  "http://127.0.0.1:8765/search.html?q=attack&selected=attack&kwic=attack",
  { waitUntil: "networkidle" }
);
await page.waitForTimeout(1000);
console.log(
  JSON.stringify(
    {
      url: page.url(),
      heading: await page.locator("#result-heading").innerText(),
      chineseNodes: await page.locator(".network-node.zh").count(),
      englishNodes: await page.locator(".network-node.en").count(),
      seedChinese: await page.locator(".network-node.seed-node.zh").count(),
      seedEnglish: await page.locator(".network-node.seed-node.en").count(),
      networkText: await page.locator("#network-count").innerText(),
      errors,
    },
    null,
    2
  )
);
await browser.close();
