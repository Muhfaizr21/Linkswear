const fs = require('fs');
const html = fs.readFileSync('debug.html', 'utf8');

const regex = /__moduleData__\s*=\s*({.*?});/s;
const match = html.match(regex);

if (match) {
    try {
        const data = JSON.parse(match[1]);
        fs.writeFileSync('moduleData.json', JSON.stringify(data, null, 2));
        console.log('Saved moduleData.json successfully.');
    } catch (e) {
        console.log('JSON parse error:', e.message);
    }
} else {
    // maybe it is var __moduleData__ = {...}
    const regex2 = /var __moduleData__ = ({.*});/s;
    const match2 = html.match(regex2);
    if (match2) {
        console.log('Found with var!');
    } else {
        console.log('Could not find __moduleData__');
        // Let's print out the script tags that contain "moduleData"
        const cheerio = require('cheerio');
        const $ = cheerio.load(html);
        $('script').each((i, el) => {
            const htmlText = $(el).html();
            if (htmlText && htmlText.includes('__moduleData__')) {
                console.log('Found script tag of length:', htmlText.length);
                fs.writeFileSync('script_dump.txt', htmlText);
            }
        });
    }
}
