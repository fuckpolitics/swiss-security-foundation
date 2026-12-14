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
  await page.waitForSelector("#sourceReceipt");
  for (const lang of ["en", "de"]) {
    if (lang === "de") await page.click("#lang");
    for (const width of [320,390,768,950,1366]) {
      await page.setViewportSize({width,height:820});
      await page.evaluate(() => {
        const get = selector => document.querySelector(selector);
        const click = selector => get(selector).click();
        const check = () => {
          for (const el of document.querySelectorAll("#case, .caseDesk, .casePaper, .bankRows button, .sourcePick"))
            if (el.scrollWidth > el.clientWidth + 2) throw Error(innerWidth + el.outerHTML.slice(0,100));
        };
        for (const [i,time] of ["09:14","09:38","10:05"].entries()) {
          click(".sourcePick:nth-child("+(i+1)+")");
          if (!get("#sourceReceipt").textContent.includes(time)) throw Error(time);
          check();
        }
        for (const [i,text] of ["RF-290","10:42","11:06"].entries()) {
          click(".bankRows button:nth-child("+(i+1)+")");
          if (!get("#caseResult").textContent.includes(text) ||
              get("#case").classList.contains("settled") !== (i===2)) throw Error(text);
          check();
        }
        click("#resetCase");
        if (get("#caseResult").textContent || !get(".sourcePick:last-child").hidden) throw Error("reset");
      });
      console.log(lang,width,"passed");
    }
    await page.click("#replay");
    await page.click("#replay");
    assert.match(await page.innerText("#sourceReceipt"), /09:14/);
    await page.locator(".bankRows button").last().press("Enter");
    const downloaded = page.waitForEvent("download");
    await page.click(".caseActions .outline");
    const report = require("node:fs").readFileSync(await (await downloaded).path(), "utf8");
    assert.match(report,/→  11:06  RF-209/);
    assert.match(report,/CHF 0/);
    await page.click("#resetCase");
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
