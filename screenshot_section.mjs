import puppeteer from "puppeteer-core";
import fs from "fs";

const CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2] || "http://localhost:3000";
const section = process.argv[3] || "full";

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: "new",
  args: ["--no-sandbox"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });

// Screenshot just the visible viewport (above the fold)
await page.screenshot({ 
  path: `./temporary screenshots/screenshot-section-${section}.png`, 
  clip: { x: 0, y: 0, width: 1440, height: 900 } 
});
await browser.close();
console.log(`Saved viewport screenshot: ${section}`);
