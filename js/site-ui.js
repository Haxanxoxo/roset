(() => {
  const categories = [['Crossbody Bags','Crossbody'],['Tote Bags','Tote'],['Clutches','Clutch'],['Shoulder Bags','Shoulder bag'],['Satchels','Satchel'],['Top Handle Bags','Top-handle bag']];
  const nav = document.querySelector('#nav-links, #shop-nav');
  if (nav) {
    nav.setAttribute('aria-label', 'Main navigation');
    nav.innerHTML = `<a href="shop-all.html">Shop all bags</a><details class="collection-menu"><summary>Collections <svg aria-hidden="true" viewBox="0 0 12 8"><path d="m2 2 4 4 4-4"/></svg></summary><div class="mega-panel"><div class="collection-links"><span class="mega-label">FIND YOUR FAVOURITE</span>${categories.map(([label,type])=>`<a href="shop-all.html?style=${encodeURIComponent(type)}">${label}</a>`).join('')}<a class="mega-all" href="shop-all.html">Explore all bags ↗</a></div><a class="mega-feature" href="shop-all.html?style=Shoulder%20bag"><img src="images/statement-shoulder-bag.avif" alt="Cognac shoulder bag with a statement buckle"><span class="mega-feature-copy"><small>THE EVERYDAY EDIT</small><strong>Carry it beautifully.</strong><span class="mega-cta">SHOP SHOULDER BAGS ↗</span></span></a></div></details><a href="shop-all.html?style=Clutch">Clutches</a><a href="about.html">Our story</a><a href="contact.html">Contact</a>`;
  }
  const homeMenu = document.querySelector('#menu-toggle');
  const closeMenus = () => {
    document.querySelectorAll('.collection-menu').forEach(menu => menu.open = false);
    if (nav) nav.classList.remove('open');
    document.querySelector('#menu-toggle, .mobile-menu')?.setAttribute('aria-expanded','false');
  };
  homeMenu?.setAttribute('aria-controls','nav-links');
  homeMenu?.setAttribute('aria-expanded','false');
  homeMenu?.addEventListener('click', () => {
    homeMenu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));
  });
  nav?.addEventListener('click', event => {if(event.target.closest('a')) closeMenus();});
  document.addEventListener('click', event => {if(!event.target.closest('.header, .shop-header')) closeMenus();});
  document.addEventListener('keydown', event => {
    if(event.key === 'Escape' && (nav?.classList.contains('open') || nav?.querySelector('details[open]'))) {
      closeMenus();
      (homeMenu || document.querySelector('.mobile-menu'))?.focus();
    }
  });
  const header = document.querySelector('.header, .shop-header');
  // Keep the dropdown outside the hero's clipped slideshow container.
  const homeHero = document.querySelector('.hero');
  if (homeHero && header?.parentElement === homeHero) homeHero.before(header);
  const shade = document.createElement('div');
  shade.className='nav-shade';shade.setAttribute('aria-hidden','true');document.body.append(shade);
  const updateHeader = () => {
    header?.classList.toggle('is-scrolled',window.scrollY > 45);
    if(header)document.documentElement.style.setProperty('--nav-bottom',header.getBoundingClientRect().bottom+'px');
  };
  window.addEventListener('scroll',updateHeader,{passive:true}); updateHeader();
  window.addEventListener('resize',updateHeader);
  const collectionMenu = nav?.querySelector('.collection-menu');
  let leaveTimer;
  collectionMenu?.addEventListener('pointerenter',event=>{
    if(event.pointerType==='mouse' && matchMedia('(min-width:1001px)').matches){clearTimeout(leaveTimer);collectionMenu.open=true;updateHeader();}
  });
  collectionMenu?.addEventListener('pointerleave',()=>{
    if(matchMedia('(min-width:1001px)').matches)leaveTimer=setTimeout(()=>{collectionMenu.open=false;},180);
  });
  collectionMenu?.addEventListener('focusout',event=>{if(!collectionMenu.contains(event.relatedTarget))collectionMenu.open=false;});

  // Native dialog supplies keyboard focus containment and Escape dismissal.
  const dialog = document.createElement('dialog');
  dialog.className = 'site-search';
  dialog.setAttribute('aria-labelledby','site-search-title');
  dialog.innerHTML = `<button class="search-close" type="button" aria-label="Close search">×</button><p class="search-eyebrow">THE ROSET COLLECTION</p><h2 id="site-search-title">Find your next favourite.</h2><form action="shop-all.html" method="get" role="search"><label for="site-search-input">Search by bag name, style or colour</label><div class="search-input-row"><input id="site-search-input" name="q" type="search" autocomplete="off" placeholder="Try black, tote or crystal" autofocus><button type="submit">Search →</button></div></form><p class="search-status" role="status">Start typing to explore the collection.</p><div class="search-results"></div><a class="search-all" href="shop-all.html">Browse all bags →</a>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('.search-results');
  const status = dialog.querySelector('.search-status');
  let items = null, failed = false;
  const normalize = text => String(text).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function renderSearch() {
    const terms = normalize(input.value).split(' ').filter(Boolean).map(word => ({bags:'bag',totes:'tote',clutches:'clutch'}[word] || word));
    results.replaceChildren();
    if (!items) {status.textContent = failed ? 'Search preview is unavailable. Use Shop All to try again.' : 'Loading the collection…'; return;}
    const matches = items.filter(p => terms.every(word => normalize([p.name,p.type,...(p.colors || [])].join(' ')).includes(word)));
    status.textContent = !terms.length ? 'A few favourites to get you started.' : matches.length ? `${matches.length} matching bags · showing ${Math.min(6,matches.length)}` : 'No bags found. Try a colour or a different style.';
    matches.slice(0,6).forEach(p => {
      const link = document.createElement('a'); link.href = productPageUrl(p.id); link.className='search-result';
      const image = new Image(); image.src=p.images[0]; image.alt=p.name; image.width=70; image.height=85;
      const copy=document.createElement('span'); const title=document.createElement('strong');title.textContent=p.name;
      const price=document.createElement('small');price.textContent=displayPrice(p.price);copy.append(title,price);link.append(image,copy);results.append(link);
    });
    dialog.querySelector('.search-all').href='shop-all.html'+(input.value.trim() ? '?q='+encodeURIComponent(input.value.trim()) : '');
  }
  input.addEventListener('input',renderSearch);
  document.querySelectorAll('[data-open-search], .shop-actions [aria-label="Search bags"]').forEach(control => {
    control.addEventListener('click',event => {event.preventDefault();closeMenus();dialog.showModal();renderSearch();input.focus();});
  });
  dialog.querySelector('.search-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();dialog.close();}});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  readCatalog().then(products=>{items=products;if(dialog.open)renderSearch();}).catch(()=>{failed=true;if(dialog.open)renderSearch();});
})();
