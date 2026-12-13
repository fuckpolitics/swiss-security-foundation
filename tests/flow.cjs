// Run with Playwright and Chrome. An optional URL exercises the published build.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const assert = require("node:assert/strict");
const target = process.argv[2] || pathToFileURL(path.resolve(__dirname, "../index.html")).href;

async function check(browser) {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(7500);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(target, { waitUntil: "domcontentloaded", timeout: 25000 });
  await page.waitForSelector("#stepNote");
  await page.evaluate(() => document.fonts.ready);
  for (const lang of ["en", "de"]) {
    if (lang === "de") await page.click("#lang");
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 840 });
      await page.evaluate(() => {
        const get = selector => document.querySelector("#case " + selector);
        const buttons = [...document.querySelectorAll("#case .ticks button")];
        const nodes = [...document.querySelectorAll("#case .node")];
        const input = get("#amount");
        const number = el => Number(el.textContent.replace(/\D/g, ""));
        if (buttons.length !== 4 || nodes.length !== 4) throw Error("Missing step or address");
        buttons.forEach((button, stage) => {
          button.click();
          nodes.forEach((node, id) => {
            node.click();
            for (let a = 50; a <= 950; a += 50) {
              input.value = String(a);
              input.dispatchEvent(new Event("input", { bubbles: true }));
              const wanted = [
                [1000, 0, 0, 0],
                [0, 1000, 0, 0],
                [0, 1000 - a, a, 0],
                [0, 0, a, 1000 - a],
              ][stage];
              const actual = nodes.map(n => number(n.querySelector("strong")));
              if (get(".ticks [aria-pressed=true]") !== button ||
                  get(".node[aria-pressed=true]") !== node ||
                  actual.some((value, i) => value !== wanted[i]) ||
                  number(get(".balance")) !== wanted[id] ||
                  document.querySelectorAll("#case path.live").length !== stage ||
                  get("#totals").textContent !== `A ${a / 10}% · B ${(1000 - a) / 10}%`) {
                throw Error(JSON.stringify({ stage, id, a, actual, wanted }));
              }
            }
          });
        });
        const map = get(".map");
        if (map.scrollWidth > map.clientWidth || buttons.some(b => b.scrollWidth > b.clientWidth + 1))
          throw Error("Flow diagram overflows at " + innerWidth);
      });
      await page.locator("#amount").evaluate(el => el.scrollIntoView({ block: "end" }));
      await page.locator(".return").waitFor({ state: "hidden" });
      console.log(lang, width, "304 combinations passed");
    }
    await page.locator(".ticks button").nth(2).click();
    await page.locator(".n1").click();
    await page.locator("#amount").press("Home");
    assert.equal(await page.innerText(".n1 strong"), "950");
    await page.locator("#amount").press("End");
    assert.equal(await page.innerText(".n1 strong"), "50");
    const downloaded = page.waitForEvent("download");
    await page.click(".inspector button");
    const report = require("node:fs").readFileSync(await (await downloaded).path(), "utf8");
    assert.match(report, /09:21/);
    assert.doesNotMatch(report, /09:38/);
    assert.match(report, /(?:Relay|Verteiler) +50\n/);
    await page.locator(".answers button").nth(1).click();
    assert.match(await page.innerText("#feedback"), /950 \+ 50/);
    await page.locator("#amount").press("Home");
    assert.match(await page.innerText("#feedback"), /50 \+ 950/);
  }
  await page.click("#replay");
  await page.click("#replay");
  assert.equal(await page.innerText(".n0 strong"), "1.000");
  await page.click("#replay");
  await page.waitForSelector(".ticks button:last-child[aria-pressed=true]");
  assert.equal(await page.innerText(".n3 strong"), "950");
  assert.deepEqual(errors, []);
  console.log("Keyboard, report, evidence, replay passed");
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await check(browser);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
