(() => {
  const picks = [
    ['product-10','images/hero-black-crystal-teardrop.avif'],
    ['product-19','images/hero-blush-frame-satchel.avif'],
    ['product-15','images/be-chic-tan-stripe-mobile.avif'],
    ['product-37','images/recreate-floral-bag-lifestyle.avif'],
    ['product-7','images/about-roset-tan-ring-bag.avif']
  ];
  readCatalog().then(products => {
    const carousel = document.querySelector('#inspire-carousel');
    const cards = document.createDocumentFragment();
    for (const [id,photo] of picks) {
      const product = products.find(p=>p.id===id); if(!product)continue;
      const article=document.createElement('article');article.className='inspire-card';
      const cover=document.createElement('a');cover.href=productPageUrl(id);cover.className='inspire-video-wrap';
      const image=new Image();image.src=photo;image.alt=product.name+' styling inspiration';image.loading='lazy';cover.append(image);
      const details=document.createElement('div');details.className='inspire-product';
      const thumb=new Image();thumb.src=product.images[0];thumb.alt='';thumb.className='inspire-thumb';thumb.loading='lazy';
      const copy=document.createElement('div');copy.className='inspire-info';
      const name=document.createElement('div');name.className='inspire-name';
      const link=document.createElement('a');link.href=cover.href;link.textContent=product.name;name.append(link);
      const price=document.createElement('div');price.className='inspire-price';price.textContent=displayPrice(product.price);
      const cta=document.createElement('a');cta.className='inspire-link';cta.href=cover.href;cta.textContent='Explore this bag';
      copy.append(name,price,cta);details.append(thumb,copy);article.append(cover,details);cards.append(article);
    }
    carousel.replaceChildren(cards);
  }).catch(()=>{});
})();
