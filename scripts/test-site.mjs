import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = "C:/Users/86152/Desktop/孙子兵法";
const screenshotDir = path.join(root, ".work");
const baseUrl = "http://127.0.0.1:8765";
await fs.mkdir(screenshotDir, { recursive: true });
const corpusPayload = JSON.parse(
  await fs.readFile(
    path.join(root, "Sun-Tzu-Corpus", "data", "corpus.json"),
    "utf8"
  )
);
const corpusPairs = new Set(
  corpusPayload.entries.map(
    (entry) =>
      `${entry.term_zh.toLocaleLowerCase()}\u0000${entry.term_en.toLocaleLowerCase()}`
  )
);

const browser = await chromium.launch({
  headless: true,
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1080 } });
const consoleErrors = [];
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});
page.on("pageerror", (error) => consoleErrors.push(error.message));

await page.goto(`${baseUrl}/index.html`, { waitUntil: "networkidle" });
await page.waitForFunction(() => {
  const value = document.querySelector("#home-entry-count")?.textContent;
  return value && value !== "—";
});
const entryCount = await page.locator("#home-entry-count").textContent();
const categoryCards = await page.locator(".category-card").count();
const wordmark = await page.locator(".wordmark strong").textContent();
const headlineStyle = await page.locator(".hero h1 em").evaluate((element) => {
  const emphasis = getComputedStyle(element);
  const heading = getComputedStyle(element.closest("h1"));
  return {
    fontStyle: emphasis.fontStyle,
    fontFamilyMatches: emphasis.fontFamily === heading.fontFamily,
    fontWeightMatches: emphasis.fontWeight === heading.fontWeight,
  };
});
const categoryCardCounts = await page
  .locator(".category-card strong")
  .allTextContents();
if (entryCount !== "547") throw new Error(`Expected 547 home entries, got ${entryCount}`);
if (wordmark.trim() !== "The Art of War") {
  throw new Error(`Unexpected wordmark: ${wordmark}`);
}
if (
  headlineStyle.fontStyle !== "normal" ||
  !headlineStyle.fontFamilyMatches ||
  !headlineStyle.fontWeightMatches
) {
  throw new Error(`Headline emphasis style mismatch: ${JSON.stringify(headlineStyle)}`);
}
if (categoryCards !== 4) throw new Error(`Expected 4 categories, got ${categoryCards}`);
if (
  categoryCardCounts.some((value) => value.trim() === "0") ||
  categoryCardCounts.reduce((sum, value) => sum + Number(value), 0) !== 547
) {
  throw new Error(`Category cards do not reconcile: ${categoryCardCounts.join(", ")}`);
}
const homeText = await page.locator("body").innerText();
if (homeText.includes("550") || /filename/i.test(homeText)) {
  throw new Error("Home page still exposes the old filename/count wording.");
}
if (!homeText.includes("Chinese Text Project") || /supplied workbook/i.test(homeText)) {
  throw new Error("Home page source description is incorrect.");
}
const ctextLinks = await page
  .locator('#about-data a[href="https://ctext.org/art-of-war"]')
  .count();
if (ctextLinks !== 1) throw new Error("Home page ctext source link is missing.");
await page.screenshot({
  path: path.join(screenshotDir, "website-index-desktop.png"),
  fullPage: true,
});

await page.locator('[data-lang="zh-Hant"]').click();
await page.waitForFunction(() => document.documentElement.lang === "zh-Hant");
if (!page.url().includes("lang=zh-Hant")) {
  throw new Error(`Traditional Chinese language state missing from URL: ${page.url()}`);
}
if (!(await page.locator(".hero h1").innerText()).includes("目的論視角分析")) {
  throw new Error("Traditional Chinese hero title did not render.");
}
if ((await page.locator('[data-i18n="navExplore"]').innerText()) !== "探索語料庫") {
  throw new Error("Traditional Chinese navigation did not render.");
}
if (!(await page.locator(".category-card h3").first().innerText()).includes("作戰")) {
  throw new Error("Traditional Chinese category labels did not render.");
}
await page.screenshot({
  path: path.join(screenshotDir, "website-index-zh-Hant.png"),
  fullPage: true,
});
await page.locator('[data-lang="en"]').click();
await page.waitForFunction(() => document.documentElement.lang === "en");

await page.getByRole("link", { name: "Explore the corpus" }).click();
await page.waitForLoadState("networkidle");
await page.waitForFunction(() => {
  const value = document.querySelector("#result-heading")?.textContent || "";
  return value.includes("547 entries");
});
const searchText = await page.locator("body").innerText();
if (searchText.includes("550") || /filename/i.test(searchText)) {
  throw new Error("Search page still exposes the old filename/count wording.");
}

const initial = {
  networkNodes: await page.locator(".network-node").count(),
  treemapTiles: await page.locator(".treemap-purpose-tile").count(),
  treemapCountSum: await page.locator(".treemap-purpose-tile").evaluateAll((cells) =>
    cells.reduce((sum, cell) => sum + Number(cell.dataset.count), 0)
  ),
  sankeyNodes: await page.locator(".translation-sankey-node").count(),
  sankeyLinks: await page.locator(".translation-sankey-link").count(),
  sankeyCategoryTotal: await page
    .locator('.translation-sankey-node[data-column="0"]')
    .evaluateAll((nodes) =>
      nodes.reduce((sum, node) => sum + Number(node.dataset.value), 0)
    ),
  methodCodes: await page.locator(".method-catalog-item").count(),
  kwicRows: await page.locator(".kwic-row").count(),
};
if (Object.values(initial).some((count) => count === 0)) {
  throw new Error(`A visualization is empty: ${JSON.stringify(initial)}`);
}
if (initial.treemapTiles !== 12 || initial.treemapCountSum !== 547) {
  throw new Error(`Treemap does not reconcile to the corpus: ${JSON.stringify(initial)}`);
}
if (
  initial.sankeyNodes !== 13 ||
  initial.sankeyLinks !== 27 ||
  initial.sankeyCategoryTotal !== 547 ||
  initial.methodCodes !== 6
) {
  throw new Error(`Sankey or method catalogue is incomplete: ${JSON.stringify(initial)}`);
}
await page.screenshot({
  path: path.join(screenshotDir, "website-search-desktop.png"),
  fullPage: true,
});

await page.locator("#corpus-search").fill("攻");
await page.waitForTimeout(350);
await page.waitForFunction(() =>
  document.querySelector("#result-heading")?.textContent?.includes("攻")
);
if (!page.url().includes("q=%E6%94%BB") && !page.url().includes("q=攻")) {
  throw new Error(`Search query missing from URL: ${page.url()}`);
}

await page.locator("#category-filter").selectOption("Offensive Operations");
await page.waitForFunction(() =>
  document.querySelector("#result-heading")?.textContent?.includes("Offensive Operations")
);

await page.locator(".network-node").first().dispatchEvent("click");
await page.waitForTimeout(250);
const searchedValue = await page.locator("#corpus-search").inputValue();
if (!searchedValue) throw new Error("Clicking a network node did not populate search.");
if (!page.url().includes("selected=")) {
  throw new Error(`Selected term missing from URL: ${page.url()}`);
}

await page.locator("#clear-filters").click();
await page.waitForTimeout(250);
const beforeTreemap = await page.locator("#corpus-search").inputValue();
await page
  .locator(
    '.treemap-purpose-tile[data-category="Military Manoeuvres"][data-purpose="Operational guidance"]'
  )
  .click();
await page.waitForFunction(() =>
  document.querySelector("#result-heading")?.textContent?.includes("103 entries")
);
const treemapSelection = {
  category: await page.locator("#category-filter").inputValue(),
  purpose: await page.locator("#purpose-filter").inputValue(),
  filteredTileCount: await page
    .locator(
      '.treemap-purpose-tile[data-category="Military Manoeuvres"][data-purpose="Operational guidance"]'
    )
    .getAttribute("data-count"),
  url: page.url(),
};
if (
  treemapSelection.category !== "Military Manoeuvres" ||
  treemapSelection.purpose !== "Operational guidance" ||
  treemapSelection.filteredTileCount !== "103" ||
  new URL(treemapSelection.url).searchParams.get("category") !==
    "Military Manoeuvres" ||
  new URL(treemapSelection.url).searchParams.get("purpose") !==
    "Operational guidance" ||
  beforeTreemap !== ""
) {
  throw new Error(`Treemap selection did not coordinate filters: ${JSON.stringify(treemapSelection)}`);
}

await page.locator("#clear-filters").click();
await page.waitForTimeout(250);
const firstSankeyLink = page.locator('.translation-sankey-link[data-stage="1"]').first();
const sankeyValue = Number(await firstSankeyLink.getAttribute("data-value"));
const sankeySource = await firstSankeyLink.getAttribute("data-source");
const sankeyTarget = await firstSankeyLink.getAttribute("data-target");
await firstSankeyLink.dispatchEvent("click");
await page.waitForTimeout(250);
const sankeySelection = {
  category: await page.locator("#category-filter").inputValue(),
  method: await page.locator("#method-filter").inputValue(),
  expected: sankeyValue,
  rendered: await page.locator(".summary-metric strong").first().innerText(),
  url: page.url(),
};
if (
  sankeySelection.category !== sankeySource ||
  sankeySelection.method !== sankeyTarget ||
  Number(sankeySelection.rendered.replaceAll(",", "")) !== sankeySelection.expected ||
  new URL(sankeySelection.url).searchParams.get("category") !== sankeySource ||
  new URL(sankeySelection.url).searchParams.get("method") !== sankeyTarget
) {
  throw new Error(`Sankey link did not coordinate filters: ${JSON.stringify(sankeySelection)}`);
}

await page.locator("#clear-filters").click();
await page.locator("#method-filter").selectOption("Adaptation");
await page.waitForTimeout(250);
const derivedFilter = {
  result: await page.locator(".summary-metric strong").first().innerText(),
  url: page.url(),
};
if (
  derivedFilter.result !== "10" ||
  new URL(derivedFilter.url).searchParams.get("method") !== "Adaptation"
) {
  throw new Error(`Derived method filter failed: ${JSON.stringify(derivedFilter)}`);
}

await page.locator("#corpus-search").fill("definitely-no-such-corpus-term");
await page.waitForTimeout(350);
if (!(await page.locator("#global-empty").isVisible())) {
  throw new Error("No-results message did not appear.");
}

await page.locator("#empty-reset").click();
await page.waitForTimeout(250);
if (!(await page.locator("#result-heading").textContent()).includes("547 entries")) {
  throw new Error("Reset did not restore the full corpus.");
}

const downloadPromise = page.waitForEvent("download");
await page.locator("#export-csv").click();
const download = await downloadPromise;
if (!download.suggestedFilename().endsWith(".csv")) {
  throw new Error("CSV export did not produce a CSV file.");
}

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${baseUrl}/search.html?q=攻&category=Offensive%20Operations`, {
  waitUntil: "networkidle",
});
await page.waitForFunction(() =>
  document.querySelector("#result-heading")?.textContent?.includes("攻")
);
const bodyOverflow = await page.evaluate(() => {
  return document.documentElement.scrollWidth - window.innerWidth;
});
if (bodyOverflow > 1) throw new Error(`Mobile page overflows by ${bodyOverflow}px`);
await page.screenshot({
  path: path.join(screenshotDir, "website-search-mobile.png"),
  fullPage: true,
});

await page.setViewportSize({ width: 1100, height: 900 });
await page.goto(
  `${baseUrl}/search.html?q=%E6%94%BB&category=Offensive%20Operations&lang=zh-Hant`,
  { waitUntil: "networkidle" }
);
await page.waitForFunction(() => document.documentElement.lang === "zh-Hant");
if (!(await page.locator("#result-heading").innerText()).includes("攻勢作戰")) {
  throw new Error("Traditional Chinese category label missing from search summary.");
}
if ((await page.locator("#corpus-table thead").innerText()).includes("Chinese term")) {
  throw new Error("Table headers were not localized.");
}
await page.screenshot({
  path: path.join(screenshotDir, "website-search-zh-Hant.png"),
  fullPage: true,
});

await page.goto(`${baseUrl}/codebook.html?lang=zh-Hant`, {
  waitUntil: "networkidle",
});
await page.waitForFunction(() => document.documentElement.lang === "zh-Hant");
const codebookState = {
  title: await page.locator(".document-title").innerText(),
  visibleZh: await page.locator('[data-lang-content="zh-Hant"]').isVisible(),
  englishHidden: await page.locator('[data-lang-content="en"]').isHidden(),
  categoryCards: await page.locator(".codebook-entry:visible").count(),
  entryCount: await page.locator("[data-corpus-entry-count]").first().innerText(),
};
if (
  !codebookState.title.includes("語料如何編碼") ||
  !codebookState.visibleZh ||
  !codebookState.englishHidden ||
  codebookState.categoryCards !== 4 ||
  codebookState.entryCount !== "547"
) {
  throw new Error(`Codebook page or language content is incorrect: ${JSON.stringify(codebookState)}`);
}
await page.screenshot({
  path: path.join(screenshotDir, "website-codebook-zh-Hant.png"),
  fullPage: true,
});

await page.goto(`${baseUrl}/report.html`, { waitUntil: "networkidle" });
const reportState = {
  title: await page.locator(".document-title").innerText(),
  sections: await page.locator(".report-section:visible").count(),
  questions: await page.locator(".report-question:visible").count(),
  hasTreemapAnalysis: await page.getByText("Hierarchical Treemap", { exact: true }).count(),
  hasSankeyAnalysis: await page.getByText("Three-Layer Sankey Diagram", { exact: true }).count(),
  hasNetworkAnalysis: await page.getByText("Interactive Network Graph", { exact: true }).count(),
  hasKwicAnalysis: await page.getByText("Bilingual KWIC", { exact: true }).count(),
};
if (
  !reportState.title.includes("Skopos-Theoretical Analysis") ||
  reportState.sections !== 8 ||
  reportState.questions !== 3 ||
  reportState.hasTreemapAnalysis === 0 ||
  reportState.hasSankeyAnalysis === 0 ||
  reportState.hasNetworkAnalysis === 0 ||
  reportState.hasKwicAnalysis === 0
) {
  throw new Error(`Learning report is incomplete: ${JSON.stringify(reportState)}`);
}
await page.screenshot({
  path: path.join(screenshotDir, "website-report-desktop.png"),
  fullPage: true,
});
await page.locator('[data-lang="zh-Hant"]').click();
await page.waitForFunction(() => document.documentElement.lang === "zh-Hant");
const reportLanguageSwitch = {
  title: await page.locator(".document-title").innerText(),
  visibleZh: await page.locator('.report-section:visible').count(),
  englishHidden: await page.locator('[data-lang-content="en"]').isHidden(),
  url: page.url(),
};
if (
  !reportLanguageSwitch.title.includes("目的論視角分析") ||
  reportLanguageSwitch.visibleZh !== 8 ||
  !reportLanguageSwitch.englishHidden ||
  new URL(reportLanguageSwitch.url).searchParams.get("lang") !== "zh-Hant"
) {
  throw new Error(
    `Learning report language switch failed: ${JSON.stringify(reportLanguageSwitch)}`
  );
}

await page.goto(`${baseUrl}/ai-use.html?lang=en`, { waitUntil: "networkidle" });
const declarationText = await page.locator("body").innerText();
if (
  !declarationText.includes("OpenAI Codex") ||
  !declarationText.includes("over-segmented") ||
  !declarationText.includes("human_checked")
) {
  throw new Error("AI declaration does not include the required use and correction record.");
}
await page.screenshot({
  path: path.join(screenshotDir, "website-ai-use.png"),
  fullPage: true,
});

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${baseUrl}/report.html?lang=zh-Hant`, {
  waitUntil: "networkidle",
});
await page.waitForFunction(() => document.documentElement.lang === "zh-Hant");
const reportMobileOverflow = await page.evaluate(
  () => document.documentElement.scrollWidth - window.innerWidth
);
if (reportMobileOverflow > 1) {
  throw new Error(`Mobile report overflows by ${reportMobileOverflow}px`);
}
await page.screenshot({
  path: path.join(screenshotDir, "website-report-mobile-zh-Hant.png"),
  fullPage: true,
});

await page.setViewportSize({ width: 1200, height: 900 });
await page.goto(
  `${baseUrl}/search.html?q=%E5%8B%9D&selected=%E5%8B%9D&kwic=%E5%8B%9D`,
  { waitUntil: "networkidle" }
);
await page.waitForFunction(() =>
  document.querySelectorAll(".network-node.en").length > 1
);
const victoryNetwork = {
  seedNodes: await page.locator(".network-node.seed-node.zh").count(),
  translationNodes: await page.locator(".network-node.en").count(),
  sharedNeighbors: await page.locator("#network-shared").isChecked(),
};
if (
  victoryNetwork.seedNodes !== 1 ||
  victoryNetwork.translationNodes < 2 ||
  !victoryNetwork.sharedNeighbors
) {
  throw new Error(`Unexpected victory-neighborhood graph: ${JSON.stringify(victoryNetwork)}`);
}

await page.goto(
  `${baseUrl}/search.html?q=attack&selected=attack&kwic=attack`,
  { waitUntil: "networkidle" }
);
await page.waitForFunction(
  () =>
    document.querySelectorAll(".network-node.zh").length > 1 &&
    document.querySelectorAll(".network-node.seed-node.en").length === 1
);
const attackNetwork = {
  chineseNodes: await page.locator(".network-node.zh").count(),
  englishNodes: await page.locator(".network-node.en").count(),
  seedNodes: await page.locator(".network-node.seed-node.en").count(),
  links: await page.locator(".network-link").count(),
};
if (
  attackNetwork.chineseNodes < 2 ||
  attackNetwork.englishNodes < 2 ||
  attackNetwork.seedNodes !== 1 ||
  attackNetwork.links < attackNetwork.chineseNodes
) {
  throw new Error(`Unexpected attack-hub graph: ${JSON.stringify(attackNetwork)}`);
}
const renderedNetworkLinks = await page.locator(".network-link").evaluateAll(
  (links) =>
    links.map((link) => ({
      source: link.dataset.source,
      target: link.dataset.target,
    }))
);
for (const link of renderedNetworkLinks) {
  const pair = `${link.source
    .slice(3)
    .toLocaleLowerCase()}\u0000${link.target.slice(3).toLocaleLowerCase()}`;
  if (!corpusPairs.has(pair)) {
    throw new Error(`Rendered a network link absent from corpus.json: ${pair}`);
  }
}
await page.screenshot({
  path: path.join(screenshotDir, "website-network-ego.png"),
  fullPage: true,
});

if (consoleErrors.length) {
  throw new Error(`Browser console errors:\n${consoleErrors.join("\n")}`);
}

console.log(
  JSON.stringify(
    {
      status: "PASS",
      entryCount,
      categoryCards,
      initialVisualizations: initial,
      mobileOverflowPx: bodyOverflow,
      reportMobileOverflowPx: reportMobileOverflow,
      victoryNetwork,
      attackNetwork,
      treemapSelection,
      sankeySelection,
      derivedFilter,
      codebookState,
      reportState,
      reportLanguageSwitch,
      verifiedCorpusLinks: renderedNetworkLinks.length,
      download: download.suggestedFilename(),
      screenshots: [
        "website-index-desktop.png",
        "website-index-zh-Hant.png",
        "website-search-desktop.png",
        "website-search-mobile.png",
        "website-search-zh-Hant.png",
        "website-codebook-zh-Hant.png",
        "website-report-desktop.png",
        "website-ai-use.png",
        "website-report-mobile-zh-Hant.png",
        "website-network-ego.png",
      ],
    },
    null,
    2
  )
);
await browser.close();
