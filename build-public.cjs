const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

console.log('Generating fresh SEO guides, schemas and sitemaps...');
execSync('node build-seo.cjs', { stdio: 'inherit', cwd: __dirname });

const out = path.join(__dirname, 'dist');
fs.mkdirSync(out, { recursive: true });

for (const name of fs.readdirSync(__dirname)) {
  if (name.endsWith('.html') || ['products.json', 'info-pages.json', 'robots.txt', 'sitemap.xml', 'llms.txt'].includes(name)) {
    fs.copyFileSync(path.join(__dirname, name), path.join(out, name));
  }
}

for (const folder of ['css', 'js', 'images']) {
  if (fs.existsSync(path.join(__dirname, folder))) {
    fs.cpSync(path.join(__dirname, folder), path.join(out, folder), { recursive: true });
  }
}

console.log('Public assets copied to dist; secrets and backend excluded.');
