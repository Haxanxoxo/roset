// Browsers block fetch('products.json') in direct file previews.
// Run node sync-preview.cjs after editing the JSON to refresh that preview.
const fs = require('node:fs');
const path = require('node:path');
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, 'products.json'), 'utf8'));
fs.writeFileSync(path.join(__dirname, 'js/catalog-preview.js'),
  '// Generated from products.json by sync-preview.cjs.\n' +
  'window.rosetPreviewCatalog = ' + JSON.stringify(catalog) + ';\n');
