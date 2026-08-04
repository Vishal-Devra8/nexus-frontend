const fs = require('fs');
const path = require('path');

const dirToScan = path.join(__dirname, '../web');

function scanDir(dir, regex, results = new Set()) {
  if (!fs.existsSync(dir)) return results;
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      scanDir(fullPath, regex, results);
    } else if (item.isFile() && (item.name.endsWith('.js') || item.name.endsWith('.html') || item.name.endsWith('.json'))) {
      try {
        const content = fs.readFileSync(fullPath, 'utf8');
        let match;
        while ((match = regex.exec(content)) !== null) {
          results.add(match[0]);
        }
      } catch (err) {
        // ignore read errors
      }
    }
  }
  return results;
}

// Regex for URLs ending with png/jpg/webp
const urlRegex = /https?:\/\/[^\s"'`()<>]+?\.(?:png|jpg|jpeg|webp)/gi;
console.log('Scanning web directory...');
const foundUrls = scanDir(dirToScan, urlRegex);

console.log(`Found ${foundUrls.size} unique image URLs:`);
const filtered = Array.from(foundUrls).filter(url => 
  url.includes('everymatrix') || 
  url.includes('cdn') || 
  url.includes('casino') || 
  url.includes('game')
);

console.log('\nFiltered URLs:');
filtered.forEach(url => console.log(url));
