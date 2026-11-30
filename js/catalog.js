function productPageUrl(id) {
  return 'product.html?id=' + encodeURIComponent(id);
}

const bagKey = 'roset-shopping-bag-v1';
const priceFormatter = new Intl.NumberFormat('en-PK', {style: 'currency', currency: 'PKR', currencyDisplay: 'code'});

function priceInCents(price) {
  // Zero is the catalog's placeholder for a price awaiting confirmation.
  const match = String(price).trim().match(/^(?:CAD\s*\$?\s*|C?\$\s*)?(\d+|\d{1,3}(?:,\d{3})+)(?:\.(\d{1,2}))?$/i);
  if (!match) return null;
  const cents = Number(match[1].replaceAll(',', '')) * 100 + Number((match[2] || '').padEnd(2, '0'));
  return Number.isSafeInteger(cents) ? cents : null;
}

function displayPrice(price) {
  const cents = priceInCents(price);
  if (cents !== null) return cents > 0 ? priceFormatter.format(cents / 100) : 'Price coming soon';
  return typeof price === 'string' && price.trim() && Number(price) !== 0 ? price : 'Price coming soon';
}

function readBag(fallback = new Map()) {
  try {
    const saved = JSON.parse(localStorage.getItem(bagKey) || '{}');
    return new Map(Object.entries(saved).filter(([, qty]) => Number.isSafeInteger(qty) && qty > 0));
  } catch {
    return fallback;
  }
}

function loadPreviewCatalog() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'js/catalog-preview.js';
    script.onload = () => resolve(window.rosetPreviewCatalog);
    script.onerror = () => reject(new Error('The local catalog preview could not be loaded.'));
    document.head.append(script);
  });
}

async function readCatalog() {
  if (location.protocol === 'file:') return loadPreviewCatalog();
  const response = await fetch('products.json', {cache: 'no-cache'});
  if (!response.ok) throw new Error('The catalog could not be loaded.');
  return response.json();
}
