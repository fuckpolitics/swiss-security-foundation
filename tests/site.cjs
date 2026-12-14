const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const target = process.argv[2] || require("node:url").pathToFileURL(require("node:path").resolve(__dirname, "../index.html")).href;
async function audit(browser, mobile) {
  const page = await browser.newPage({
    viewport: mobile ? {width:390,height:844} : {width:1440,height:900},
    hasTouch:mobile, isMobile:mobile
  });
  const errors = [];
  page.on("pageerror", e=>errors.push(e.message));
  page.on("response", r=>{if(r.status()>=400) errors.push(r.url())});
  page.setDefaultTimeout(3800);
  const click = s=>mobile?page.tap(s):page.click(s);
  const press = s=>page.keyboard.press(s);
  const check = s=>page.waitForSelector(s);
  const route = async name=>{
    await page.evaluate(h=>location.hash=h,name);
    await page.waitForFunction(h=>location.hash==="#"+h && (h==="home" ? !document.querySelector("#hero").hidden : !!document.querySelector("article")),name);
    await page.waitForTimeout(100);
  };
  await page.goto(target,{waitUntil:"domcontentloaded",timeout:30000});
  await page.evaluate(()=>document.fonts.ready);
  await click("#play");
  for(let i=0;i<5;i++){
    await click(".tabs button:nth-child("+(i+1)+")");
    assert.equal(await page.locator(".tabs button.on").count(),1);
    const path = await page.getAttribute(".cta .primary","href");
    await click(".cta .primary");
    await check("#row0");
    assert.equal(new URL(page.url()).hash,path);
    await click("header .brand");
    await check("#hero h1");
  }
  await click("#prev");await click("#next");
  await click("#theme");await click("#theme");
  await click("#lang");await click("#lang");
  if(mobile) await click("#menu");
  await click(mobile?".portalMenu":"#portal");
  await click("#blocked button");
  await click("#find");
  await page.fill("#query","asset tracing");
  await press("Enter");
  await check(".running");
  await page.evaluate(()=>scrollTo(0,0));
  await click(".cta a:last-child");
  await check(".running");
  await page.evaluate(()=>scrollTo(0,0));
  if(!mobile) await click(".skip");
  await page.evaluate(()=>document.querySelector(".introBlock").scrollIntoView());
  await click(".return");
  await page.waitForFunction(()=>scrollY===0);
  for (let i=1;i<=6;i++){
    if(mobile) await click("#menu");
    await click("nav a:nth-child("+i+")");
    await check("article");
    await click("header .brand");
    await check("#hero h1");
  }
  for(const name of ["about","services-membership","working-groups","team","journal","contact","privacy","impressum","accessibility"]){
    await click("footer a[href='#"+name+"']");
    await check("article");
    await page.waitForTimeout(120);
    assert.equal(new URL(page.url()).hash,"#"+name);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name);
    const counts = await page.evaluate(()=>{
      const all=s=>[...document.querySelectorAll(s)];
      for (const [i,el] of all("aside button").entries()){
        el.click();
        if(!document.getElementById("row"+i)) throw Error("missing reader row");
      }
      for(const [i,el] of all(".roster button").entries()){
        el.click();
        if(+document.querySelector("#choose").value!==i)throw Error("profile");
      }
      for(const el of all("#list details")){
        el.querySelector("summary").click();
        el.querySelector(".outline").click();
        if(!document.querySelector("#reading[open] h2"))throw Error("article");
        document.querySelector("#reading button").click();
        el.querySelector("summary").click();
      }
      return [all("aside button").length,all(".roster button").length,all("#list details").length];
    });
    if(!mobile)console.log(name,counts);
    if(name==="team"){
      await page.selectOption("#choose","0");
      await click("#profile button");
      assert.equal(await page.inputValue("#choose"),"31");
      await click("#profile button:nth-of-type(2)");
      await page.fill("article input","Alex Weber");
      assert.equal(await page.locator(".roster button").count(),1);
    }
    if(name==="journal"){
      for(let i=1;i<=6;i++)await click(".months button:nth-child("+i+")");
      await click("#everyMonth");
      await click("#pick");await click("#review");
      assert.equal(await page.locator(".paperEntry").count(),23);
      await press("Escape");
      await click("#list summary");await click("#list button.outline");
      await press("ArrowRight");await press("ArrowLeft");await press("Escape");
    }
  }
  await click("footer button");await click("#credits button");
  await click("footer .brand");await check("#hero h1");
  if(mobile){
    await page.focus("#menu");await press("Enter");
    await check("nav.show");await press("Escape");
    assert.equal(await page.getAttribute("#menu","aria-expanded"),"false");
  }
  assert.deepEqual(errors,[]);
  console.log(mobile?"mobile":"desktop","passed");
}
(async()=>{const browser=await chromium.launch({channel:"chrome"});
  try{await Promise.all([audit(browser,false),audit(browser,true)])}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
