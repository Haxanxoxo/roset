function initializeCart(products) {
  const productsById = new Map(products.map(product => [product.id, product]));
  const drawer = document.createElement('dialog');
  drawer.id = 'shopping-bag';
  drawer.className = 'cart-drawer';
  drawer.setAttribute('aria-labelledby', 'shopping-title');
  drawer.innerHTML = `
    <div class="drawer-head">
      <h2 id="shopping-title">Your shopping bag</h2>
      <button type="button" class="drawer-close" aria-label="Close shopping bag" autofocus>&times;</button>
    </div>
    <div class="drawer-body">
      <div id="cart-items"></div>
      <div class="cart-empty" hidden><h3>Your bag is empty</h3><a href="shop-all.html#catalog">Shop bags &rarr;</a></div>
    </div>
    <div class="drawer-footer">
      <div class="cart-summary"><p>Items <span data-item-count></span></p><p class="subtotal">Subtotal <strong data-subtotal></strong></p></div>
      <a class="drawer-checkout" href="checkout.html">Continue to checkout &rarr;</a>
      <button type="button" class="drawer-continue">Continue shopping</button>
      <p id="cart-status" role="status"></p>
    </div>
    <p class="cart-live" role="status"></p>
    <template id="cart-line">
    <article class="bag-line">
      <a class="cart-photo" tabindex="-1" aria-hidden="true"><img alt="" loading="lazy"></a>
      <div class="line-detail">
        <h3><a class="cart-name"></a></h3>
        <p class="cart-color"></p>
        <p class="unit-price"></p>
        <div class="line-controls">
          <div class="bag-quantity"><button type="button" data-change="-1">&minus;</button><span></span><button type="button" data-change="1">+</button></div>
          <button type="button" class="remove-item" data-change="remove">Remove</button>
        </div>
      </div>
      <strong class="line-total"></strong>
    </article>
  </template>`;
  document.body.append(drawer);
  const trigger = document.querySelector('[data-open-cart]');
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', drawer.id);
  const list = drawer.querySelector('#cart-items');
  const status = drawer.querySelector('#cart-status');
  const template = drawer.querySelector('#cart-line').content.firstElementChild;
  let bag = readBag();
  let storageAvailable = true;

  function createLine(product, quantity, cents) {
    const row = template.cloneNode(true);
    row.dataset.id = product.id;
    const url = productPageUrl(product.id);
    row.querySelector('.cart-photo').href = url;
    row.querySelector('img').src = product.images[0];
    const name = row.querySelector('.cart-name');
    name.href = url;
    name.textContent = product.name;
    row.querySelector('.cart-color').textContent = product.colorName || (product.colors || []).join(' / ');
    row.querySelector('.unit-price').textContent = displayPrice(product.price);
    const total = row.querySelector('.line-total');
    total.hidden = !cents;
    if (cents) total.textContent = priceFormatter.format(cents * quantity / 100);
    row.querySelector('.bag-quantity span').textContent = quantity;
    for (const [action, label] of [['-1','Remove one'], ['1','Add one'], ['remove','Remove all units of']]) {
      row.querySelector('[data-change="' + action + '"]').setAttribute('aria-label', label + ' ' + product.name);
    }
    return row;
  }

  function render() {
    const lines = document.createDocumentFragment();
    let count = 0;
    let subtotal = 0;
    let pending = false;
    for (const [id, qty] of bag) {
      const product = productsById.get(id);
      if (!product) continue;
      const cents = priceInCents(product.price);
      if (!cents) pending = true;
      else subtotal += cents * qty;
      count += qty;
      lines.append(createLine(product, qty, cents));
    }
    list.replaceChildren(lines);
    drawer.querySelector('.cart-summary').hidden = !count;
    drawer.querySelector('.cart-empty').hidden = Boolean(count);
    drawer.querySelector('.drawer-checkout').hidden = !count || pending;
    drawer.querySelector('[data-item-count]').textContent = count;
    drawer.querySelector('[data-subtotal]').textContent = pending ? 'Price coming soon' : priceFormatter.format(subtotal / 100);
    trigger.querySelector('[data-cart-count]').textContent = count;
    trigger.setAttribute('aria-label', 'Open shopping bag, ' + count + (count === 1 ? ' item' : ' items'));
    status.textContent = !storageAvailable ? 'Your browser could not save these changes for your next visit.' : pending ? 'Remove items awaiting a price before continuing to checkout.' : '';
    window.dispatchEvent(new Event('roset:cart-updated'));
  }

  async function change(id, delta) {
    if (!productsById.has(id)) return;
    function update() {
      if (storageAvailable) bag = readBag(bag);
      const previous = bag.get(id) || 0;
      const next = delta === 'remove' ? 0 : previous + delta;
      if (!Number.isSafeInteger(next)) return;
      if (next > 0) bag.set(id, next);
      else bag.delete(id);
      try {
        localStorage.setItem(bagKey, JSON.stringify(Object.fromEntries(bag)));
        storageAvailable = true;
      } catch {
        storageAvailable = false;
      }
      render();
    }
    if (navigator.locks) await navigator.locks.request(bagKey, update);
    else update();
  }

  list.addEventListener('click', async event => {
    const control = event.target.closest('[data-change]');
    if (!control) return;
    const row = control.closest('.bag-line');
    const action = control.dataset.change;
    const index = Array.from(list.children).indexOf(row);
    await change(row.dataset.id, action === 'remove' ? action : Number(action));
    const nextRow = list.children[Math.min(index, list.children.length - 1)];
    const focusTarget = nextRow?.querySelector('[data-change="' + action + '"]')
      || drawer.querySelector('.cart-empty a');
    focusTarget.focus({preventScroll:true});
    const qty = bag.get(row.dataset.id);
    const productName = productsById.get(row.dataset.id).name;
    const announcement = qty ? productName + ', quantity ' + qty + '.' : productName + ' removed.';
    const live = drawer.querySelector('.cart-live');
    live.textContent = announcement;
  });
  function open() {
    if (!drawer.open) drawer.showModal();
  }
  trigger.addEventListener('click', event => {
    event.preventDefault();
    open();
  });
  drawer.querySelector('.drawer-close').addEventListener('click', () => drawer.close());
  drawer.querySelector('.drawer-continue').addEventListener('click', () => drawer.close());
  drawer.querySelector('.cart-empty a').addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', event => {
    if (event.target !== drawer) return;
    const bounds = drawer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX >= bounds.right) drawer.close();
  });
  function cartHash() {
    return location.hash === '#cart' || location.hash === '#bag';
  }
  drawer.addEventListener('close', () => {
    if (cartHash()) history.replaceState(history.state, '', location.pathname + location.search);
  });
  window.addEventListener('hashchange', () => {
    if (cartHash()) open();
    else if (drawer.open) drawer.close();
  });
  function refresh() {
    if (storageAvailable) bag = readBag(bag);
    render();
  }
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', event => {
    if (!event.key || event.key === bagKey) refresh();
  });
  render();
  if (cartHash()) open();
  return {change, open};
}
