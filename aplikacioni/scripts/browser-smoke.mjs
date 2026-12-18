import puppeteer from "puppeteer-core";
import { Launcher } from "chrome-launcher";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.TEST_URL || "http://127.0.0.1:3137";
if (!["localhost","127.0.0.1"].includes(new URL(base).hostname)) throw new Error("Vetëm server lokal prove.");
const executablePath = process.env.CHROME_PATH || Launcher.getInstallations()[0];
if (!executablePath) throw new Error("Cakto CHROME_PATH.");
const browser = await puppeteer.launch({executablePath,headless:true,args:["--no-sandbox"]});
const results=[];
function check(name, ok) { results.push({name,pass:!!ok}); if(!ok) throw new Error(name); }
async function click(p,text) {
  const el=await p.evaluateHandle(t=>[...document.querySelectorAll("button,a")].find(e=>e.textContent.trim().includes(t)),text);
  if (!el.asElement()) throw new Error("Mungon "+text);
  await el.asElement().click();
}
async function login(name) {
  const context=await browser.createBrowserContext();
  const p=await context.newPage(); await p.setViewport({width:375,height:812,isMobile:true,hasTouch:true});
  await p.goto(base+"/hyrja",{waitUntil:"networkidle0"}); await click(p,name);
  await p.waitForFunction(()=>location.pathname==="/"); await p.waitForNetworkIdle(); return p;
}
async function api(p,url,method,data) {
  return p.evaluate(async ({url,method,data})=>{
    const r=await fetch(url,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
    const j=await r.json(); if(!r.ok) throw new Error(j.error); return j;
  },{url,method,data});
}
async function raw(p,url,method,data) {
  return p.evaluate(async ({url,method,data})=>{
    const r=await fetch(url,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
    return {status:r.status,body:await r.json()};
  },{url,method,data});
}
try {
  const passenger=await login("Arta"), driver=await login("Dreni"), other=await login("Genti");
  check("Pamja 375 px",await passenger.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const t=await api(driver,"/api/udhetimet","POST",{nisja:"Provë",destinacioni:"AAB",ora:"08:30",vendtakimi:"Qendra",vende:1});
  const r=await api(passenger,"/api/kerkesa","POST",{udhetimId:t.id,vendtakimi:"Qendra"});
  await api(driver,"/api/udhetimet","PATCH",{id:t.id,ora:"08:35"});
  check("Shoferi ndryshon orën e vet",(await raw(passenger,"/api/udhetimet","PATCH",{id:t.id,ora:"09:00"})).status===403);
  await passenger.goto(base+"/udhetimi/"+t.id,{waitUntil:"networkidle0"});
  const denied=await other.evaluate(async()=>await (await fetch("/api/gjendja")).json());
  check("Izolimi i kërkesave",!denied.kerkesa.some(x=>x.id===r.id));
  const forbidden=await raw(passenger,"/api/kerkesa","PATCH",{id:r.id,decision:"accepted"});
  check("Udhëtari nuk mund të pranojë",forbidden.status===403);
  await passenger.goto(base+"/kerkesa/"+r.id,{waitUntil:"networkidle0"});
  await passenger.waitForFunction(()=>document.body.innerText.includes("Në pritje"));
  await passenger.setOfflineMode(true);
  await passenger.waitForFunction(()=>document.body.innerText.includes("Lidhja mungon"),{timeout:15000});
  check("Ndërprerja tregon paralajmërim",true);
  await api(driver,"/api/kerkesa","PATCH",{id:r.id,decision:"accepted"});
  await passenger.setOfflineMode(false);
  await passenger.evaluate(()=>window.dispatchEvent(new Event("online")));
  await passenger.waitForFunction(()=>document.body.innerText.includes("E pranuar"),{timeout:20000});
  check("Rilidhja lexon pranimin",true);
  await passenger.goto(base+"/udhetimi/"+t.id,{waitUntil:"networkidle0"});
  await passenger.waitForFunction(()=>document.body.innerText.includes("Nuk ka vende të lira"),{timeout:20000});
  check("Vendet rifreskohen",await passenger.evaluate(()=>[...document.querySelectorAll("dl div")].find(e=>e.textContent.includes("Vende të lira"))?.querySelector("dd")?.textContent==="0"));
  await passenger.goto(base+"/njoftimet",{waitUntil:"networkidle0"});
  await passenger.waitForSelector(`[data-request-id="${r.id}"] button`);
  await passenger.click(`[data-request-id="${r.id}"] button`);
  await passenger.waitForFunction(()=>location.pathname.startsWith("/kerkesa/"));
  check("Njoftimi hap kërkesën",true);
  const notices=await passenger.evaluate(async()=>await (await fetch("/api/gjendja")).json());
  check("Njoftimi shënohet i lexuar",notices.njoftimet.filter(n=>n.kerkeseId===r.id).length===1 && notices.njoftimet.find(n=>n.kerkeseId===r.id).lexuar);
  const last=await api(driver,"/api/udhetimet","POST",{nisja:"Provë gare",destinacioni:"AAB",ora:"08:30",vendtakimi:"Qendra",vende:1});
  const a=await api(passenger,"/api/kerkesa","POST",{udhetimId:last.id,vendtakimi:"Qendra"});
  const b=await api(other,"/api/kerkesa","POST",{udhetimId:last.id,vendtakimi:"Qendra"});
  const race=await Promise.all([raw(driver,"/api/kerkesa","PATCH",{id:a.id,decision:"accepted"}),raw(driver,"/api/kerkesa","PATCH",{id:b.id,decision:"accepted"})]);
  check("Vetëm një fitues për vendin e fundit",race.map(x=>x.status).sort().join(",")==="200,409");
  const winner=race[0].status===200?a:b;
  check("Pranimi i përsëritur është idempotent",(await raw(driver,"/api/kerkesa","PATCH",{id:winner.id,decision:"accepted"})).status===200);
  const trips=await driver.evaluate(async()=>await (await fetch("/api/udhetimet")).json());
  check("Vendet pas përsëritjes mbeten zero",trips.udhetimet.find(x=>x.id===last.id).vende===0);
  const invalid=await raw(driver,"/api/kerkesa","PATCH",{id:"invalid",decision:"accepted"});
  check("ID e pavlefshme refuzohet",invalid.status===404);
  await passenger.goto(base+"/udhetimi/1",{waitUntil:"networkidle0"});
  await passenger.setRequestInterception(true);
  const intercept=req=>req.url().endsWith("/api/preferuar") && req.method()==="POST"
    ? req.respond({status:503,contentType:"application/json",body:JSON.stringify({error:"Gabim prove"})})
    : req.continue();
  passenger.on("request",intercept);
  await click(passenger,"Ruaj si të preferuar");
  await passenger.waitForFunction(()=>document.body.innerText.includes("Gabim prove"));
  check("Preferimi rikthehet pas gabimit",await passenger.evaluate(()=>[...document.querySelectorAll("button")].some(e=>e.textContent.includes("Ruaj si të preferuar"))));
  passenger.off("request",intercept); await passenger.setRequestInterception(false);
  await driver.goto(base+"/",{waitUntil:"networkidle0"}); await click(driver,"Dil");
  await driver.waitForFunction(()=>[...document.querySelectorAll("a")].some(a=>a.textContent==="Hyr"));
  const loggedOut=await driver.evaluate(async()=>(await fetch("/api/gjendja")).status);
  check("Dalja mbyll sesionin",loggedOut===401);
  console.log(JSON.stringify(results,null,2));
  if (process.env.SAVE_EVIDENCE === "1") {
    await mkdir("../evidence",{recursive:true});
    await writeFile("../evidence/browser-results.json",JSON.stringify(results,null,2));
  }
} finally { await browser.close(); }
