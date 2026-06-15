const { chromium } = require('playwright');
const fs = require('fs');

async function debug() {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    });
    const page = await context.newPage();
    const url = 'https://www.lazada.co.id/products/linkswear-polo-shirt-kaos-polo-pria-dewasa-kaos-polo-distro-original-bandung-i6761746799-s12853304139.html';
    
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(5000); // wait for dynamic content
    
    const html = await page.content();
    fs.writeFileSync('debug.html', html);
    
    await browser.close();
}

debug().catch(console.error);
