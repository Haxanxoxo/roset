const menuButton = document.querySelector('.mobile-menu');
const menu = document.querySelector('#shop-nav');
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.focus();
  }
});
readCatalog().then(products => initializeCart(products)).catch(() => {
  document.querySelector('[data-open-cart]').href = 'shop-all.html#cart';
});
