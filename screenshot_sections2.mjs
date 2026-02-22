import puppeteer from "puppeteer-core";

const CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: "new",
  args: ["--no-sandbox"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle2", timeout: 30000 });

const pageHeight = await page.evaluate(() => document.body.scrollHeight);
console.log("Page height:", pageHeight);

const positions = [
  { y: Math.floor(pageHeight * 0.15), name: "about" },
  { y: Math.floor(pageHeight * 0.35), name: "topics" },
  { y: Math.floor(pageHeight * 0.6), name: "events" },
  { y: Math.floor(pageHeight * 0.82), name: "cta" },
];

for (const s of positions) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), s.y);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ 
    path: `./temporary screenshots/screenshot-p2-${s.name}.png`, 
    clip: { x: 0, y: 0, width: 1440, height: 900 } 
  });
  console.log(`Saved ${s.name} at y=${s.y}`);
}

await browser.close();
