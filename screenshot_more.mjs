import puppeteer from "puppeteer-core";
const CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
// Stats section ~2670, testimonials ~3800
for (const s of [{y:2570, name:"stats"}, {y:3780, name:"testimonials"}]) {
  await page.screenshot({ path: `./temporary screenshots/screenshot-fix-${s.name}.png`, clip: { x:0, y:s.y, width:1440, height:900 } });
}
await browser.close();
console.log("Done");
