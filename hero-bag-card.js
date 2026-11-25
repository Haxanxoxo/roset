(() => {
  const bags = [
    {id: 'product-10', name: 'Black Crystal Teardrop Bag', image: 'images/hero-black-crystal-teardrop.png'},
    {id: 'product-19', name: 'Blush Frame Satchel', image: 'images/hero-blush-frame-satchel.png'}
  ];
  const card = document.querySelector('.overlay-card');
  let active = 0;
  function show(index) {
    active = (index + bags.length) % bags.length;
    const bag = bags[active];
    const url = 'product.html?id=' + encodeURIComponent(bag.id);
    card.querySelector('.hero-bag-photo').href = url;
    const image = card.querySelector('.hero-bag-photo img');
    image.src = bag.image;
    image.alt = bag.name;
    const name = card.querySelector('.hero-bag-name');
    name.href = url;
    name.textContent = bag.name;
    card.querySelector('.hero-bag-link').href = url;
  }
  card.querySelectorAll('[data-bag-step]').forEach(button => {
    button.addEventListener('click', () => show(active + Number(button.dataset.bagStep)));
  });
  show(active);
})();
