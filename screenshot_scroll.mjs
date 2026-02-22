import puppeteer from "puppeteer-core";
import fs from "fs";

const CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sections = [
  { y: 900, name: "about" },
  { y: 1800, name: "topics" },
  { y: 2700, name: "events" },
  { y: 3500, name: "cta" },
];

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: "new",
  args: ["--no-sandbox"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle2", timeout: 30000 });

for (const s of sections) {
  await page.evaluate((y) => window.scrollTo(0, y), s.y);
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ 
    path: `./temporary screenshots/screenshot-section-${s.name}.png`, 
    clip: { x: 0, y: 0, width: 1440, height: 900 } 
  });
}

await browser.close();
console.log("Done");
