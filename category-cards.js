(() => {
  readCatalog().then(products => {
    const cards = document.querySelectorAll('.category-card');
    cards.forEach(card => {
      const category = card.dataset.category;
      const product = category === 'all'
        ? products[1]
        : products.find(item => item.type === category);
      if (!product?.images?.length) return;
      const image = card.querySelector('img');
      image.src = product.images[0];
      image.alt = product.name;
    });
  }).catch(() => {
    const cards = document.querySelectorAll('.category-card');
    cards.forEach(card => {
      const type = card.dataset.category;
      const category = type === 'all'
        ? window.rosetPreviewCatalog?.[1]
        : window.rosetPreviewCatalog?.find(item => item.type === type);
      if (!category) return;
      const image = card.querySelector('img');
      image.src = category.images[0];
      image.alt = category.name;
    });
  });
})();
