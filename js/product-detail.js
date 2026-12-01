const lightbox = document.querySelector('.photo-dialog');
const zoomButton = document.querySelector('.lightbox-image');
const quantity = document.querySelector('#quantity');
const less = document.querySelector('#less');
const more = document.querySelector('#more');
function setupGallery(product) {
  const photos = product.images;
  const views = product.views || [];
  const strip = document.querySelector('.thumbs');
  const side = views.indexOf('Side');
  const profileLink = document.querySelector('.profile-link');
  profileLink.hidden = side < 0;
  if (!photos.length) {
    document.querySelector('.pdp-gallery').hidden = true;
    return;
  }
  const labels = photos.map((_, i) => views[i] ? views[i] + ' view' : 'Photo ' + (i + 1));
  const thumbs = photos.map((src, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', labels[i]);
    const image = new Image();
    image.alt = '';
    image.src = src;
    button.append(image);
    strip.append(button);
    button.addEventListener('click', () => selectPhoto(i));
    return button;
  });
  let activePhoto = 0;

  function selectPhoto(index) {
    activePhoto = (index + photos.length) % photos.length;
    const label = labels[activePhoto];
    const colorDesc = product.colorName || (product.colors || []).join(' & ');
    const styleDesc = (product.type || 'handbag').toLowerCase();
    const seoAlt = `${product.name}${colorDesc ? ' in ' + colorDesc : ''} — luxury women's ${styleDesc} in Pakistan, ${label.toLowerCase()}`;
    for (const id of ['main-photo', 'large-photo']) {
      const image = document.getElementById(id);
      image.src = photos[activePhoto];
      image.alt = seoAlt;
    }
    thumbs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === activePhoto)));
    const counter = (activePhoto + 1) + ' / ' + photos.length;
    document.querySelector('#angle').textContent = label;
    document.querySelector('#angle-count').textContent = counter;
    document.querySelector('#lightbox-caption').textContent = label + ' · ' + counter;
    zoomButton.setAttribute('aria-pressed', 'false');
    zoomButton.style.removeProperty('--x');
    zoomButton.style.removeProperty('--y');
  }
  const initialPhoto = Number(location.hash.match(/^#photo-(\d+)$/)?.[1]);
  selectPhoto(initialPhoto >= 1 && initialPhoto <= photos.length ? initialPhoto - 1 : 0);
  document.querySelector('.enlarge').addEventListener('click', () => lightbox.showModal());
  profileLink.addEventListener('click', () => {
    selectPhoto(side);
    lightbox.showModal();
  });
  document.querySelector('.dismiss-photo').addEventListener('click', () => lightbox.close());
  document.querySelector('#previous').addEventListener('click', () => selectPhoto(activePhoto - 1));
  document.querySelector('#next').addEventListener('click', () => selectPhoto(activePhoto + 1));
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') selectPhoto(activePhoto - 1);
    if (event.key === 'ArrowRight') selectPhoto(activePhoto + 1);
  });
}
function setZoomOrigin(event) {
  const rect = zoomButton.getBoundingClientRect();
  zoomButton.style.setProperty('--x', (event.clientX - rect.left) / rect.width * 100 + '%');
  zoomButton.style.setProperty('--y', (event.clientY - rect.top) / rect.height * 100 + '%');
}
zoomButton.addEventListener('click', event => {
  if (event.detail) setZoomOrigin(event);
  zoomButton.setAttribute('aria-pressed', String(zoomButton.getAttribute('aria-pressed') !== 'true'));
});
zoomButton.addEventListener('pointermove', event => {
  if (zoomButton.getAttribute('aria-pressed') === 'true') setZoomOrigin(event);
});

function setQuantity(value) {
  quantity.value = String(value);
  less.disabled = value <= 1;
  more.disabled = value >= 99;
}
less.addEventListener('click', () => setQuantity(Number(quantity.value) - 1));
more.addEventListener('click', () => setQuantity(Number(quantity.value) + 1));

const menu = document.querySelector('#shop-nav');
document.querySelector('.delivery-link').addEventListener('click', () => {
  document.querySelector('#delivery').open = true;
});
const mobileOrder = document.querySelector('.mobile-order');
const purchaseRow = document.querySelector('.order-row');
function updateMobileOrder() {
  mobileOrder.hidden = document.querySelector('.pdp').hidden || purchaseRow.getBoundingClientRect().bottom > 0;
}
window.addEventListener('scroll', updateMobileOrder, {passive: true});
window.addEventListener('resize', updateMobileOrder);
updateMobileOrder();
const toggle = document.querySelector('.mobile-menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!event.target.closest('.shop-header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function renderRelated(product, products) {
  const matching = products.filter(item => item.type === product.type);
  const byId = new Map(products.map(item => [item.id, item]));
  const ids = new Set([...(product.relatedIds || []), ...matching.map(item => item.id), ...byId.keys()]);
  ids.delete(product.id);
  const list = document.querySelector('.related-list');
  for (const id of ids) {
    const item = byId.get(id);
    if (!item) continue;
    const link = document.createElement('a');
    link.href = productPageUrl(id);
    const image = new Image();
    image.loading = 'lazy';
    image.alt = '';
    if (item.images.length) image.src = item.images[0];
    const title = document.createElement('span');
    title.textContent = item.name;
    link.append(image, title);
    const entry = document.createElement('li');
    entry.append(link);
    list.append(entry);
    if (list.children.length === 3) break;
  }
  document.querySelector('.related-products').hidden = !list.children.length;
}

function renderProduct(product, products, cart) {
  const title = product.seoTitle || product.name + ' - Luxury Women’s Bag in Pakistan | ROSET';
  const desc = product.seoDescription || product.description;
  const canonical = 'https://www.rosetbags.com/product.html?id=' + encodeURIComponent(product.id);
  document.title = title;
  document.querySelector('link[rel=canonical]')?.setAttribute('href', canonical);
  document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', desc);
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical);
  if (product.images?.[0]) {
    const imgUrl = product.images[0].startsWith('http') ? product.images[0] : 'https://www.rosetbags.com/' + product.images[0];
    let ogImg = document.querySelector('meta[property="og:image"]');
    if (!ogImg) {
      ogImg = document.createElement('meta');
      ogImg.setAttribute('property', 'og:image');
      document.head.append(ogImg);
    }
    ogImg.setAttribute('content', imgUrl);
  }
  document.querySelectorAll('[data-product-name]').forEach(node => node.textContent = product.name);
  const price = displayPrice(product.price);
  document.querySelector('#detail-price').textContent = price;
  document.querySelector('[data-sticky-price]').textContent = price;
  const type = product.type || product.collection;
  const crumb = document.querySelector('#type-crumb');
  const plurals = {Clutch: 'Clutches', Crossbody: 'Crossbody bags', Satchel: 'Satchels', Tote: 'Totes', 'Shoulder bag': 'Shoulder bags', 'Top-handle bag': 'Top-handle bags'};
  crumb.textContent = plurals[type] || type;
  crumb.href = 'shop-all.html?style=' + encodeURIComponent(type);
  document.querySelector('.pdp-type').textContent = type;
  document.querySelector('.pdp-description').textContent = product.description;
  const colors = product.colors || [];
  document.querySelector('#color-name').textContent = product.colorName || colors.join(' & ');
  document.querySelector('.color-block').hidden = !colors.length && !product.colorName;
  const palette = {
    Cream: '#e5d9bc', Brown: '#86512c', Silver: '#c0c0c0', Black: '#242221',
    Green: '#456747', Purple: '#987ca8', Red: '#a32b33', Blue: '#385b82',
    Pink: '#d99aa7', Burgundy: '#733b49', Orange: '#d77438', Gray: '#908d8a',
    Gold: '#c4a056', Yellow: '#dfbf4f', White: '#faf9f5'
  };
  const swatches = colors.flatMap(color => color === 'Multicolor' ? ['#3e5e9e','#ba4233','#e0c34f'] : [palette[color] || color]);
  const chip = document.querySelector('.color-chip');
  chip.hidden = !swatches.length;
  if (swatches.length > 1) {
    const width = 100 / swatches.length;
    const bands = swatches.map((color, i) => `${color} ${i * width}% ${(i + 1) * width}%`);
    chip.style.background = 'linear-gradient(135deg, ' + bands.join(', ') + ')';
  } else {
    chip.style.background = swatches[0] || '';
  }
  document.querySelector('#size-profile').textContent = product.profile || '';
  const details = document.querySelector('#design-details');
  for (const [label, value] of Object.entries(product.details || {})) {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    term.textContent = label;
    const definition = document.createElement('dd');
    definition.textContent = value;
    row.append(term, definition);
    details.append(row);
  }
  details.closest('details').hidden = !details.children.length;
  setupGallery(product);
  renderRelated(product, products);
  renderProductReviews(product);
  document.querySelector('.pdp-order').addEventListener('submit', async event => {
    event.preventDefault();
    await cart.change(product.id, Number(quantity.value));
    cart.open();
  });
  document.querySelector('#product-status').hidden = true;
  document.querySelector('.pdp').hidden = false;
  updateMobileOrder();
}

function showCatalogMessage(message) {
  const status = document.querySelector('#product-status');
  const link = document.createElement('a');
  link.href = 'shop-all.html';
  link.textContent = 'Browse all bags';
  status.replaceChildren(message + ' ', link);
}

readCatalog().then(products => {
  const cart = initializeCart(products);
  const id = new URLSearchParams(location.search).get('id');
  const product = products.find(item => item.id === id);
  if (product) renderProduct(product, products, cart);
  else showCatalogMessage('This bag could not be found.');
}).catch(() => showCatalogMessage('The product details could not load. Please refresh to try again.'));
