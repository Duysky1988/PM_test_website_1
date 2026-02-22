import puppeteer from "puppeteer-core";

const CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle2", timeout: 30000 });

// Get section positions
const positions = await page.evaluate(() => {
  const sections = ['#about', '#topics', '#events', '#join'];
  return sections.map(sel => {
    const el = document.querySelector(sel);
    return el ? { id: sel, y: el.getBoundingClientRect().top + window.scrollY } : null;
  });
});
console.log("Section positions:", JSON.stringify(positions));

for (const pos of positions) {
  if (!pos) continue;
  await page.evaluate((y) => window.scrollTo({ top: y - 80, behavior: 'instant' }), pos.y);
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ 
    path: `./temporary screenshots/screenshot-s-${pos.id.replace('#','')}.png`,
    clip: { x: 0, y: 0, width: 1440, height: 900 } 
  });
}
await browser.close();
console.log("Done");
