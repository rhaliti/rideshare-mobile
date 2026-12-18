import puppeteer from "puppeteer-core";
import { Launcher } from "chrome-launcher";
const executablePath=process.env.CHROME_PATH || Launcher.getInstallations()[0];
const browser=await puppeteer.launch({executablePath,headless:true,args:["--no-sandbox"]});
const base=process.env.TEST_URL || "http://127.0.0.1:3137";
const results=[];
async function run(mode,fn) {
  const context=await browser.createBrowserContext(); const page=await context.newPage();
  await page.evaluateOnNewDocument(mode=>{
    window.geoCalls=0;
    Object.defineProperty(navigator,"geolocation",{configurable:true,value:mode==="unavailable"?undefined:{
      getCurrentPosition(ok,fail) {
        window.geoCalls++;
        setTimeout(()=>mode==="accepted" ? ok({coords:{accuracy:37}}) : fail({code:mode==="denied"?1:3}),250);
      }
    }});
  },mode);
  try {
    await page.goto(base+"/java-08-test",{waitUntil:"networkidle0"});
    const click=async id=>page.click('[data-testid="'+id+'"]');
    const text=async id=>page.$eval('[data-testid="'+id+'"]',e=>e.textContent);
    const fill=async value=>{await page.$eval('[data-testid="meeting-input"]',e=>e.select()); await page.keyboard.type(value);};
    const assert=ok=>{if(!ok)throw Error(mode);};
    await fn({page,click,text,fill,assert}); results.push({mode,pass:true});
  } finally { await context.close(); }
}
try {
  await run("manual",async({page,click,text,fill,assert})=>{
    assert(await page.evaluate(()=>window.geoCalls===0));
    await fill("Biblioteka"); await click("confirm-meeting"); assert((await text("confirmed-meeting")).includes("Biblioteka"));
    await fill("Parkingu"); assert((await text("confirmed-meeting")).includes("Biblioteka"));
    await page.$eval('[data-testid="meeting-input"]',e=>e.select()); await page.keyboard.type("   ");
    await click("confirm-meeting"); assert((await text("meeting-error")).length>0);
    assert((await text("confirmed-meeting")).includes("Biblioteka"));
    results.push({mode:"initial, manual, draft, blank",pass:true});
  });
  for (const [mode,state] of [["accepted","success"],["denied","denied"],["timeout","timeout"],["unavailable","unavailable"]]) {
    await run(mode,async({page,click,text,fill,assert})=>{
      await click("locate-me");
      await page.waitForSelector('[data-testid="location-status"][data-state="'+state+'"]');
      if(mode==="accepted") assert((await text("location-accuracy")).includes("37"));
      assert(await page.$eval('[data-testid="locate-me"]',e=>!e.disabled));
      await fill("Parkingu"); await click("confirm-meeting"); assert((await text("confirmed-meeting")).includes("Parkingu"));
    });
  }
  console.log(JSON.stringify(results,null,2));
} finally { await browser.close(); }
