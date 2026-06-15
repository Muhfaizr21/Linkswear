const { chromium } = require('playwright-extra');
const stealth = require('puppeteer-extra-plugin-stealth')();
chromium.use(stealth);

const fs = require('fs');

const SHOP_URL = 'https://www.lazada.co.id/linkswear/?from=wangpu&langFlag=id&page=1&pageTypeId=2&q=All-Products';

async function scrapeLazada() {
    console.log('Starting scraper with stealth...');
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        viewport: { width: 1280, height: 800 }
    });
    const page = await context.newPage();
    page.setDefaultTimeout(60000); // 60s timeout
    
    console.log(`Navigating to shop: ${SHOP_URL}`);
    await page.goto(SHOP_URL, { waitUntil: 'domcontentloaded' });
    
    // Wait for manual CAPTCHA solving if needed
    console.log('Waiting 10 seconds to allow manual captcha solving if any...');
    await page.waitForTimeout(10000);
    
    console.log('Scrolling down to load products...');
    let previousHeight = 0;
    for (let i = 0; i < 15; i++) {
        await page.evaluate(() => window.scrollBy(0, window.innerHeight));
        await page.waitForTimeout(1500);
        const currentHeight = await page.evaluate(() => document.body.scrollHeight);
        if (currentHeight === previousHeight) {
            break; // No more scrolling
        }
        previousHeight = currentHeight;
    }
    
    console.log('Extracting product links...');
    const productLinks = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('a'));
        // Lazada item links usually contain "-i" and ".html"
        const hrefs = links.map(a => a.href).filter(href => href.includes('.html') && href.includes('-i') && href.includes('lazada.co.id/products'));
        return [...new Set(hrefs)];
    });
    
    console.log(`Found ${productLinks.length} product links.`);
    if (productLinks.length === 0) {
        console.log('No links found. Saving screenshot and HTML for debugging...');
        await page.screenshot({ path: 'shop_error.png' });
        const html = await page.content();
        fs.writeFileSync('shop_error.html', html);
    }
    
    const productsData = [];
    
    for (let i = 0; i < productLinks.length; i++) {
        const url = productLinks[i];
        console.log(`[${i+1}/${productLinks.length}] Scraping product: ${url}`);
        
        const productPage = await context.newPage();
        try {
            await productPage.goto(url, { waitUntil: 'domcontentloaded' });
            await productPage.waitForTimeout(5000); // Give time for scripts to execute and load __moduleData__
            
            const html = await productPage.content();
            
            // Extract using Regex for reliability
            const regex = /__moduleData__\s*=\s*({.*?});/s;
            const match = html.match(regex);
            
            if (match) {
                const data = JSON.parse(match[1]);
                const fields = data.data.root.fields;
                
                const product = fields.product;
                const skuGalleries = fields.skuGalleries || {};
                const skuInfos = fields.skuInfos || {};
                
                // Get Description (HTML)
                const description = product.desc;
                
                // Get Variations
                const variations = [];
                if (fields.productOption && fields.productOption.skuBase && fields.productOption.skuBase.properties) {
                    const props = fields.productOption.skuBase.properties;
                    props.forEach(prop => {
                        variations.push({
                            name: prop.name,
                            options: prop.values.map(v => v.name)
                        });
                    });
                }
                
                // We'll just grab the first SKU info for Price, etc.
                let price = null;
                const skus = Object.values(skuInfos);
                if (skus.length > 0) {
                    price = skus[0].price ? skus[0].price.salePrice.value : null;
                }
                
                // Grab all unique images from skuGalleries
                let images = [];
                Object.values(skuGalleries).forEach(gallery => {
                    if (gallery && Array.isArray(gallery)) {
                        gallery.forEach(imgObj => {
                            if (imgObj && imgObj.src) {
                                let src = imgObj.src;
                                src = src.replace(/_\d+x\d+q\d+\.(jpg|png|jpeg)_\.webp$/, '');
                                src = src.replace(/_\d+x\d+q\d+\.jpg$/, '');
                                images.push(src);
                            }
                        });
                    }
                });
                images = [...new Set(images)];
                
                const video = product.video ? product.video : null;
                
                productsData.push({
                    url,
                    name: product.title,
                    price,
                    images,
                    variations,
                    video,
                    description
                });
                
                console.log(`Success: ${product.title}`);
            } else {
                console.log(`Failed to find __moduleData__ for ${url}`);
            }
        } catch (err) {
            console.error(`Failed to scrape ${url}:`, err.message);
        } finally {
            await productPage.close();
        }
        
        await new Promise(resolve => setTimeout(resolve, 3000));
    }
    
    fs.writeFileSync('products.json', JSON.stringify(productsData, null, 2));
    console.log(`Saved ${productsData.length} products to products.json`);
    
    await browser.close();
}

scrapeLazada().catch(console.error);
