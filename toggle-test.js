const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({headless: true});
  const page = await browser.newPage();
  await page.goto('http://localhost:8080/index%20(2).html');
  await page.waitForSelector('#theme-toggle');
  const bgBefore = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.click('#theme-toggle');
  const bgAfter = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  console.log('Background before:', bgBefore);
  console.log('Background after:', bgAfter);
  await browser.close();
})();
