(() => {
  document.querySelectorAll('.logo, .footer-logo').forEach(el => {
    if (el.textContent.trim() === 'ROSET') el.textContent = 'ROSÉT';
  });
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

  // Floating WhatsApp concierge button across all pages
  if (!document.querySelector('.wa-float')) {
    const waLink = document.createElement('a');
    waLink.className = 'wa-float';
    waLink.href = 'https://wa.me/923312709038?text=' + encodeURIComponent('Salam Roset! I would like to inquire about a handbag.');
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.setAttribute('aria-label', 'Chat with Roset on WhatsApp (0331 2709038)');
    waLink.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.002 2.667C8.647 2.667 2.667 8.647 2.667 16.002c0 2.348.613 4.642 1.778 6.663L2.55 29.45l6.943-1.821a13.28 13.28 0 0 0 6.509 1.707h.005c7.353 0 13.333-5.98 13.333-13.334 0-3.562-1.387-6.91-3.905-9.429a13.245 13.245 0 0 0-9.433-3.906zm0 24.427h-.004a11.05 11.05 0 0 1-5.637-1.544l-.404-.24-4.121 1.081 1.1-4.017-.263-.418a11.036 11.036 0 0 1-1.693-5.954c0-6.112 4.972-11.084 11.087-11.084 2.96 0 5.743 1.153 7.835 3.247a11.01 11.01 0 0 1 3.244 7.838c0 6.113-4.974 11.091-11.144 11.091zm6.08-8.308c-.333-.167-1.971-.973-2.276-1.084-.305-.111-.528-.167-.75.167-.222.333-.861 1.084-1.056 1.306-.194.222-.389.25-.722.083-.333-.167-1.407-.519-2.681-1.655-.991-.884-1.66-1.976-1.855-2.309-.194-.333-.021-.513.146-.68.15-.15.333-.389.5-.583.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.651-.546-.563-.75-.573l-.639-.011c-.222 0-.583.083-.889.417-.305.333-1.167 1.14-1.167 2.78 0 1.639 1.195 3.223 1.361 3.446.167.222 2.351 3.59 5.696 5.034.796.344 1.417.549 1.901.703.799.254 1.526.218 2.101.132.641-.096 1.971-.806 2.249-1.584.278-.778.278-1.445.194-1.584-.083-.139-.305-.222-.639-.389z"/></svg><span class="wa-float-label">WhatsApp Us</span>`;
    document.body.append(waLink);
  }
})();
