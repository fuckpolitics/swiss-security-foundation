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
  const due = async value => assert.equal(await page.innerText(".due"),"CHF "+value);
  for (const lang of ["en","de"]) {
    if(lang==="de") await page.click("#lang");
    for (const width of [320,390,768,950,1366]) {
      await page.setViewportSize({width,height:820});
      await due("750.00");
      await page.locator(".refundRow select").last().selectOption("posted");
      await due("300.00");
      await page.click("#addCredit");
      await page.locator(".refundRow input").last().fill("300,00");
      await page.locator(".refundRow select").last().selectOption("posted");
      await due("0.00");
      await page.locator(".refundRow input").last().fill("310");
      await due("10.00");
      assert(await page.evaluate(()=>document.querySelector("#case").scrollWidth<=innerWidth));
      await page.locator(".refundRow button").last().click();
      await due("300.00");
      await page.locator("#case input").first().fill("5");
      assert(await page.isDisabled("#saveRefund"));
      await page.locator("#case > .refundLine button").click();
      console.log(lang,width,"passed");
    }
    const downloaded=page.waitForEvent("download");
    await page.click("#saveRefund");
    assert.match(require("node:fs").readFileSync(await (await downloaded).path(),"utf8"),/750.00/);
    await page.click("#theme");
  }
  assert.deepEqual(errors, []);
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await check(browser);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
