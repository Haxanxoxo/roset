// One shared component for every product. Demo entries are never customer data.
window.renderProductReviews = function(product) {
  const demo = new URLSearchParams(location.search).get('reviews') === 'demo';
  if (demo) {
    const robots = document.createElement('meta'); robots.name='robots'; robots.content='noindex, nofollow'; document.head.append(robots);
  }
  const section = document.createElement('section');section.className='product-reviews';section.id='customer-reviews';section.setAttribute('aria-labelledby','reviews-heading');
  document.querySelector('.related-products').before(section);
  section.innerHTML=`<header class="reviews-heading"><h2 id="reviews-heading">Customer Reviews</h2><p class="reviews-total"></p></header><p class="reviews-demo" ${demo?'':'hidden'}>DESIGN PREVIEW · 50 fictional sample entries. Names, ratings and text are placeholders, not customer feedback.</p><div class="reviews-summary"><div class="rating-bars" aria-label="Rating distribution"></div><button class="review-write" type="button">Write a review</button></div><div class="reviews-tools"><label>Filter <select class="review-filter"><option value="all">All ratings</option>${[5,4,3,2,1].map(n=>`<option value="${n}">${n} stars</option>`).join('')}</select></label><label>Sort <select class="review-sort"><option value="recent">Most recent</option><option value="high">Highest rating</option><option value="low">Lowest rating</option></select></label></div><p class="reviews-range" role="status"></p><div class="reviews-list"></div><nav class="reviews-pagination" aria-label="Review pages"></nav>`;
  const names=['Ayesha Khan','Fatima Ali','Zainab Ahmed','Maryam Hassan','Hira Malik','Iqra Shah','Sana Raza','Maham Tariq','Noor Fatima','Amna Siddiqui','Sadia Aslam','Saba Iqbal','Hafsa Noor','Laiba Qureshi','Alina Javed','Eman Saeed','Areeba Mirza','Minal Akhtar','Komal Sheikh','Rabia Farooq','Anum Yousaf','Nimra Abbas','Mehwish Akram','Fiza Butt','Sidra Zahid','Hina Saleem','Saira Nadeem','Zoya Arif','Dua Imran','Muneeba Khalid','Kinza Bilal','Rida Hussain','Aiman Latif','Sehrish Nasir','Madiha Ashraf','Urooj Azhar','Anosha Waseem','Bushra Nawaz','Saima Rafiq','Nadia Ilyas','Farah Kamran','Sumbul Waqar','Saman Adnan','Anila Shoaib','Asma Hanif','Uzma Shafiq','Rameen Faisal','Esha Salman','Sana Junaid','Haniya Noman'];
  const copy=[`Sample layout for a review of ${product.name}. Genuine feedback about the design will appear here.`,`Placeholder for a customer's comments about the bag's size and everyday use.`,`Sample review area for feedback about colour and finish. This is not a purchase experience.`,`Placeholder for an honest customer review, including what they liked and what could be improved.`,`Sample text for testing a longer review on mobile and desktop. Actual customer feedback will replace this entry.`];
  // Genuine, approved records can later be supplied by the backend on the product.
  const records=demo ? names.map((name,i)=>({name,rating:i<42?5:i<48?4:3,body:copy[i%copy.length],order:50-i,photos:[]})) : (product.reviews || []).filter(r=>r.approved===true);
  const average=records.length?(records.reduce((n,r)=>n+r.rating,0)/records.length).toFixed(1):null;
  section.querySelector('.reviews-total').textContent=records.length?`${average} ★ · ${records.length} ${demo?'sample reviews':'reviews'}`:'No customer reviews yet';
  const bars=section.querySelector('.rating-bars');
  [5,4,3,2,1].forEach(rating=>{
    const count=records.filter(r=>r.rating===rating).length;
    const row=document.createElement('div');row.className='rating-row';
    row.innerHTML=`<span>${rating} ★</span><meter min="0" max="${records.length||1}" value="${count}" aria-label="${rating} stars: ${count} ${demo?'sample ':''}reviews"></meter><span>${count}</span>`;bars.append(row);
  });
  let page=1;const pageSize=8;
  const filter=section.querySelector('.review-filter'),sort=section.querySelector('.review-sort');
  function render(scroll=false){
    const filtered=records.filter(r=>filter.value==='all'||r.rating===Number(filter.value));
    filtered.sort((a,b)=>sort.value==='high'?b.rating-a.rating:sort.value==='low'?a.rating-b.rating:(b.order||0)-(a.order||0));
    const pages=Math.ceil(filtered.length/pageSize);page=Math.max(1,Math.min(page,pages||1));
    const list=section.querySelector('.reviews-list');list.replaceChildren();
    const start=(page-1)*pageSize;
    section.querySelector('.reviews-range').textContent=filtered.length?`Showing ${start+1}–${Math.min(start+pageSize,filtered.length)} of ${filtered.length} ${demo?'sample reviews':'reviews'}`:'No reviews match this filter.';
    if(!records.length)section.querySelector('.reviews-range').textContent='Be the first to share your experience once reviews open.';
    filtered.slice(start,start+pageSize).forEach(r=>{
      const article=document.createElement('article');article.className='review-entry';
      const stars=document.createElement('p');stars.className='review-stars';stars.textContent='★'.repeat(r.rating)+'☆'.repeat(5-r.rating);stars.setAttribute('aria-label',r.rating+' out of 5 stars');
      const author=document.createElement('div');author.className='review-author';const avatar=document.createElement('span');avatar.className='review-avatar';avatar.textContent=r.name[0];const name=document.createElement('strong');name.textContent=r.name+(demo?' · Demo':'');author.append(avatar,name);
      const body=document.createElement('p');body.textContent=r.body;article.append(stars,author,body);
      if(r.photos?.length){const gallery=document.createElement('div');gallery.className='review-photos';r.photos.forEach(src=>{const img=new Image();img.src=src;img.loading='lazy';img.alt=demo?product.name+' — catalog photo for layout preview':'Customer photo of '+product.name;gallery.append(img);});article.append(gallery);}
      list.append(article);
    });
    const pagination=section.querySelector('.reviews-pagination');pagination.replaceChildren();
    function button(text,target,disabled=false){const b=document.createElement('button');b.type='button';b.textContent=text;b.disabled=disabled;b.setAttribute('aria-label',text==='‹'?'Previous review page':text==='›'?'Next review page':'Review page '+text);if(target===page&&/^\d+$/.test(text))b.setAttribute('aria-current','page');b.addEventListener('click',()=>{page=target;render(true);});pagination.append(b);}
    if(pages>1){button('‹',page-1,page===1);for(let i=1;i<=pages;i++)button(String(i),i);button('›',page+1,page===pages);}
    if(scroll){section.querySelector('.reviews-tools').scrollIntoView({behavior:'auto',block:'start'});pagination.querySelector('[aria-current]')?.focus({preventScroll:true});}
  }
  filter.addEventListener('change',()=>{page=1;render();});sort.addEventListener('change',()=>{page=1;render();});render();
  const dialog=document.createElement('dialog');dialog.className='review-dialog';dialog.setAttribute('aria-labelledby','review-form-title');
  dialog.innerHTML='<button type="button" class="review-close" aria-label="Close review information">×</button><h2 id="review-form-title">Share your experience</h2><p>Customer review submissions are not open yet. Once enabled, you can leave your own rating and feedback here.</p><p>Your review has not been submitted.</p>';
  document.body.append(dialog);section.querySelector('.review-write').addEventListener('click',()=>dialog.showModal());dialog.querySelector('button').addEventListener('click',()=>dialog.close());
};
