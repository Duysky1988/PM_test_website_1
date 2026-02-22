import puppeteer from "puppeteer-core";

const CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle2", timeout: 30000 });

const positions = [
  { name: "about",  y: 926 },
  { name: "topics", y: 1751 },
  { name: "events", y: 3191 },
  { name: "join",   y: 4618 },
];

for (const pos of positions) {
  // Use page coordinates in clip (not viewport coordinates)
  await page.screenshot({ 
    path: `./temporary screenshots/screenshot-fix-${pos.name}.png`,
    clip: { x: 0, y: pos.y - 80, width: 1440, height: 900 } 
  });
  console.log(`Saved ${pos.name}`);
}
await browser.close();
