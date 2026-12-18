import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { mkdir, writeFile } from "node:fs/promises";
const label = process.argv[2];
if (!["before","after"].includes(label)) throw new Error("Përdor before ose after.");
const url = process.env.AUDIT_URL || "http://127.0.0.1:3000/";
const chrome = await launch({ chromePath: process.env.CHROME_PATH, chromeFlags: ["--headless","--no-sandbox","--disable-gpu"] });
const metrics = [];
try {
  for (let i=0; i<3; i++) {
    const result = await lighthouse(url, { port:chrome.port, onlyCategories:["performance"],
      formFactor:"mobile", throttlingMethod:"simulate", disableStorageReset:false, logLevel:"error" });
    const a = result.lhr.audits;
    metrics.push({ run:i+1, lcp_ms:a["largest-contentful-paint"].numericValue,
      cls:a["cumulative-layout-shift"].numericValue, score:result.lhr.categories.performance.score });
    console.log(metrics.at(-1));
  }
  await mkdir("../evidence",{recursive:true});
  await writeFile("../evidence/lighthouse-"+label+".json",JSON.stringify({
    url, profile:"Lighthouse mobile, simulated throttling, production build", metrics
  },null,2));
} finally { await chrome.kill(); }
