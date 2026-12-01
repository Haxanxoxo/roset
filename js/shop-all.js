const grid = document.querySelector('.bag-grid');
const form = document.querySelector('.catalog-tools');
const search = document.querySelector('#bag-search');
const styleFilter = document.querySelector('#bag-type');
const colorFilter = document.querySelector('#bag-color');
const sort = document.querySelector('#bag-sort');
const resultCount = document.querySelector('#result-count');
const clearButton = document.querySelector('#clear-search');
const menu = document.querySelector('#shop-nav');
const menuButton = document.querySelector('.mobile-menu');
const productDialog = document.querySelector('#product-view');
const zoom = document.querySelector('#zoom-photo');
let cart;
const cardTemplate = document.querySelector('#bag-card').content.firstElementChild;
let catalog = [];
let byId = new Map();
let selected;
let photoIndex = 0;
function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function installCatalog() {
  catalog = Array.from(grid.children, card => {
    const title = card.querySelector('.featured-item-title');
    const name = title.textContent.trim();
    const id = card.dataset.productId;
    const type = card.dataset.type || card.querySelector('.featured-item-variants').textContent.trim();
    const colors = (card.dataset.colors || '').split(',').filter(Boolean);
    const terms = normalize([name, type, colors.join(' '), id, 'handbag bag'].join(' '));
    return {id, name, type, colors, terms, card};
  });
  byId = new Map(catalog.map(item => [item.id, item]));
  fillOptions(styleFilter, catalog.map(item => item.type));
  fillOptions(colorFilter, catalog.flatMap(item => item.colors));
  form.hidden = false;
  updateResults();
}

function fillOptions(select, values) {
  const previous = select.value;
  select.length = 1;
  for (const value of [...new Set(values)].sort()) select.add(new Option(value, value));
  if (values.includes(previous)) select.value = previous;
}

function updateResults() {
  const query = normalize(search.value);
  const words = query.split(' ').filter(Boolean).map(word => ({
    clutches: 'clutch', totes: 'tote', handbags: 'handbag', bags: 'bag', grey: 'gray', colour: 'color'
  }[word] || word));
  const ordered = [...catalog];
  if (sort.value !== 'catalog') {
    const direction = sort.value === 'az' ? 1 : -1;
    ordered.sort((a, b) => direction * a.name.localeCompare(b.name));
  }
  let count = 0;
  for (const [index, item] of ordered.entries()) {
    item.card.hidden = !words.every(word => item.terms.includes(word)) ||
      Boolean(styleFilter.value && item.type !== styleFilter.value) ||
      Boolean(colorFilter.value && !item.colors.includes(colorFilter.value));
    if (!item.card.hidden) count++;
    if (grid.children[index] !== item.card) grid.insertBefore(item.card, grid.children[index] || null);
  }
  resultCount.textContent = count + (count === 1 ? ' bag' : ' bags');
  clearButton.hidden = !(search.value || styleFilter.value || colorFilter.value || sort.value !== 'catalog');
  document.querySelector('.empty-results').hidden = count > 0;
  for (const link of menu.querySelectorAll('[data-browse]')) {
    if (link.dataset.browse === styleFilter.value) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

function resetResults() {
  form.reset();
  updateResults();
}

function toggleMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!event.target.closest('.shop-header')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false);
    menuButton.focus();
  }
});
menu.addEventListener('click', event => {
  const link = event.target.closest('[data-browse]');
  if (!link) return;
  form.reset();
  styleFilter.value = link.dataset.browse;
  updateResults();
  toggleMenu(false);
});
document.querySelector('#open-search').addEventListener('click', () => {
  toggleMenu(false);
  document.querySelector('#catalog').scrollIntoView();
  search.focus({preventScroll: true});
});
function scrollHeader() {
  document.querySelector('.shop-header').classList.toggle('scrolled', window.scrollY > 3);
}
window.addEventListener('scroll', scrollHeader, {passive: true});
scrollHeader();
form.addEventListener('submit', event => { event.preventDefault(); updateResults(); });
search.addEventListener('input', updateResults);
form.addEventListener('change', updateResults);
clearButton.addEventListener('click', resetResults);
document.querySelector('#show-all').addEventListener('click', () => { resetResults(); search.focus(); });

function showPhoto(index) {
  const photos = selected.card.querySelectorAll('.inner-track img');
  photoIndex = (index + photos.length) % photos.length;
  const image = document.querySelector('#view-photo');
  image.src = photos[photoIndex].src;
  image.alt = photos[photoIndex].alt;
  zoom.setAttribute('aria-pressed', 'false');
  zoom.setAttribute('aria-label', 'Zoom product image');
  zoom.style.removeProperty('--zoom-x');
  zoom.style.removeProperty('--zoom-y');
  document.querySelector('#photo-count').textContent = (photoIndex + 1) + ' / ' + photos.length;
  document.querySelector('#photo-prev').disabled = document.querySelector('#photo-next').disabled = photos.length < 2;
}
grid.addEventListener('click', event => {
  const add = event.target.closest('.card-add');
  if (add) {
    addToBag(add.closest('article').dataset.productId);
    return;
  }
  if (!event.target.closest('.inner-track img, .card-open')) return;
  const card = event.target.closest('article');
  selected = byId.get(card.dataset.productId);
  const track = card.querySelector('.inner-track');
  const index = event.target.matches('img') ? Array.from(track.children).indexOf(event.target) : Math.round(track.scrollLeft / track.clientWidth);
  if (event.target.matches('img')) {
    location.assign(card.dataset.detailPage + (index ? '#photo-' + (index + 1) : ''));
    return;
  }
  document.querySelector('#view-title').textContent = selected.name;
  document.querySelector('#view-style').textContent = selected.type;
  document.querySelector('#view-price').textContent = card.querySelector('.featured-item-price').textContent;
  document.querySelector('#view-colors').textContent = selected.colors.join(' / ');
  showPhoto(index);
  productDialog.showModal();
});
document.querySelector('#photo-prev').addEventListener('click', () => showPhoto(photoIndex - 1));
document.querySelector('#photo-next').addEventListener('click', () => showPhoto(photoIndex + 1));
productDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1);
  if (event.key === 'ArrowRight') showPhoto(photoIndex + 1);
});
function zoomOrigin(event) {
  const rect = zoom.getBoundingClientRect();
  zoom.style.setProperty('--zoom-x', (event.clientX - rect.left) / rect.width * 100 + '%');
  zoom.style.setProperty('--zoom-y', (event.clientY - rect.top) / rect.height * 100 + '%');
}
zoom.addEventListener('click', event => {
  if (event.detail) zoomOrigin(event);
  const enlarge = zoom.getAttribute('aria-pressed') === 'false';
  zoom.setAttribute('aria-pressed', String(enlarge));
  zoom.setAttribute('aria-label', enlarge ? 'Zoom out' : 'Zoom product image');
});
zoom.addEventListener('pointermove', event => {
  if (zoom.getAttribute('aria-pressed') === 'true') zoomOrigin(event);
});
productDialog.querySelector('.close-dialog').addEventListener('click', () => productDialog.close());
productDialog.addEventListener('click', event => {
  if (event.target !== productDialog) return;
  const rect = productDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) productDialog.close();
});

async function addToBag(id) {
  await cart.change(id, 1);
  if (productDialog.open) productDialog.close();
  cart.open();
}
document.querySelector('#add-bag').addEventListener('click', () => addToBag(selected.id));
document.querySelector('#open-bag').addEventListener('click', () => toggleMenu(false));

async function loadShopCatalog() {
  const products = await readCatalog();
  const cards = document.createDocumentFragment();
  for (const product of products) {
    const card = cardTemplate.cloneNode(true);
    card.dataset.productId = product.id;
    card.dataset.detailPage = productPageUrl(product.id);
    card.dataset.type = product.type || product.collection;
    card.dataset.colors = (product.colors || []).join(',');
    card.querySelector('.card-add').setAttribute('aria-label', 'Add ' + product.name + ' to bag');
    const titleLink = card.querySelector('.card-link');
    titleLink.href = card.dataset.detailPage;
    titleLink.textContent = product.name;
    card.querySelector('.card-open').setAttribute('aria-label', 'Quick view of ' + product.name);
    card.querySelector('.featured-item-price').textContent = displayPrice(product.price);
    card.querySelector('.featured-item-variants').textContent = card.dataset.type;
    const track = card.querySelector('.inner-track');
    const dots = card.querySelector('.dots-container');
    track.replaceChildren();
    dots.replaceChildren();
    product.images.forEach((src, index) => {
      const image = new Image();
      image.loading = 'lazy';
      image.src = src;
      const view = product.views?.[index];
      const colorText = product.colorName || (product.colors || []).join(' & ');
      const typeText = (product.type || 'handbag').toLowerCase();
      image.alt = `${product.name}${colorText ? ' (' + colorText + ')' : ''} — ${typeText} in Pakistan, ${view ? view.toLowerCase() + ' view' : 'photo ' + (index + 1)}`;
      track.append(image);
      const dot = document.createElement('div');
      dot.className = index === 0 ? 'dot active' : 'dot';
      dots.append(dot);
    });
    for (const button of card.querySelectorAll('.inner-nav')) {
      const direction = button.classList.contains('left') ? 'Previous' : 'Next';
      button.setAttribute('aria-label', direction + ' photo of ' + product.name);
      if (product.images.length < 2) button.remove();
    }
    cards.append(card);
  }
  initializeBagSliders(cards);
  grid.replaceChildren(cards);
  installCatalog();
  cart = initializeCart(products);
}

async function openLinkedSelection() {
  const linkedQuery = new URLSearchParams(location.search).get('q');
  if (linkedQuery) {
    search.value = linkedQuery;
    updateResults();
  }
  const linkedStyle = new URLSearchParams(location.search).get('style');
  const categoryName = linkedStyle ? (linkedStyle === 'Crossbody' ? 'Crossbody Bags' : linkedStyle === 'Clutch' ? 'Clutches' : linkedStyle === 'Tote' ? 'Tote Bags' : linkedStyle === 'Shoulder bag' ? 'Shoulder Bags' : linkedStyle === 'Satchel' ? 'Satchels' : linkedStyle === 'Top-handle bag' ? 'Top Handle Bags' : linkedStyle) : 'Shop All Bags';
  document.querySelector('.catalog h1').textContent = categoryName;
  if (linkedStyle && catalog.some(item => item.type === linkedStyle)) {
    styleFilter.value = linkedStyle;
    updateResults();
  }
  if (location.hash === '#bag-search') search.focus();

  const linkedItem = byId.get(new URLSearchParams(location.search).get('view'));
  if (linkedItem && !location.hash) {
    const titleControl = linkedItem.card.querySelector('.card-open');
    titleControl.focus();
    titleControl.click();
  }

  // Consume a one-time add from the product page in the shop's own storage
  // context. This also works when previewing the two HTML files directly.
  if (location.hash === '#bag') {
    const order = /^roset-add:([^:]+):([1-9]\d?)$/.exec(window.name);
    if (order && byId.has(order[1])) {
      window.name = '';
      await cart.change(order[1], Number(order[2]));
    }
    cart.open();
  }
}

loadShopCatalog().then(openLinkedSelection).catch(() => {
  const message = 'The catalog could not load. Refresh to try again.';
  resultCount.textContent = message;
});
