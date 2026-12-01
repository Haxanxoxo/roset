(() => {
  document.querySelector('.mobile-menu').addEventListener('click',event=>{
    const open=document.querySelector('#shop-nav').classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded',String(open));
  });
  const form=document.querySelector('#checkout-form');
  const layout=document.querySelector('.checkout-layout');
  const error=document.querySelector('#checkout-error');
  const button=document.querySelector('.checkout-submit');
  const phone=form.elements.phone;
  let sending=false; let lastPayload=''; let requestId='';
  let products=[];let currentLines=[];let subtotal=0;let eligible=false;
  const money=cents=>priceFormatter.format(cents/100);
  function refresh(){
    const bag=readBag();currentLines=[];subtotal=0;let invalid=false;
    for(const [id,qty] of bag){const product=products.find(p=>p.id===id);if(!product){invalid=true;continue;}const cents=priceInCents(product.price);if(!cents)invalid=true;else subtotal+=cents*qty;currentLines.push({product,qty,cents});}
    eligible=currentLines.length>0&&!invalid;
    layout.hidden=!currentLines.length;document.querySelector('.checkout-empty').hidden=Boolean(currentLines.length);
    button.disabled=sending||!eligible;
    error.textContent=invalid?'Some items are unavailable or awaiting a price. Edit your shopping bag before continuing.':'';
    const target=document.querySelector('#checkout-items');target.replaceChildren();
    currentLines.forEach(({product,qty,cents})=>{const row=document.createElement('div');row.className='checkout-line';const image=new Image();image.src=product.images[0];image.alt=product.name;const info=document.createElement('div');const link=document.createElement('a');link.href=productPageUrl(product.id);link.textContent=product.name;const quantity=document.createElement('small');quantity.textContent='Quantity: '+qty;info.append(link,quantity);const total=document.createElement('strong');total.textContent=cents?money(cents*qty):'Price pending';row.append(image,info,total);target.append(row);});
    document.querySelectorAll('[data-checkout-subtotal]').forEach(el=>el.textContent=invalid?'Pending':money(subtotal));
  }
  function validatePhone(){const digits=phone.value.replace(/[\s()+-]/g,'');phone.setCustomValidity(/^(?:03\d{9}|923\d{9})$/.test(digits)?'':'Enter a Pakistani mobile number, e.g. 0300 1234567 or +92 300 1234567.');}
  phone.addEventListener('input',validatePhone);
  form.querySelectorAll('[name=payment]').forEach(radio=>radio.addEventListener('change',()=>{document.querySelector('#payment-help').textContent=radio.value==='card'?'We’ll contact you on WhatsApp to arrange card payment securely. Do not share card details, PINs or OTPs in chat.':'Cash on delivery selected, subject to confirmation by our team.';}));
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(sending)return;refresh();validatePhone();
    if(!eligible||!form.reportValidity())return;
    const values=new FormData(form);const confirmation=document.querySelector('.checkout-confirm');
    if(location.protocol==='file:'){error.textContent='Open the website through the Node.js server to send an inquiry.';return;}
    const payload={...Object.fromEntries(values),consent:form.elements.consent.checked,items:currentLines.map(({product,qty})=>({id:product.id,qty}))};
    const serialized=JSON.stringify(payload);
    if(serialized!==lastPayload){requestId=crypto.randomUUID();lastPayload=serialized;}
    sending=true;button.disabled=true;button.textContent='Submitting your order…';error.textContent='';
    try {
    const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,requestId}),signal:AbortSignal.timeout(25000)});
    const result=await response.json();
    if(!response.ok)throw new Error(result.error||'Could not submit your order. Please retry.');
    const fields={reference:result.reference,name:values.get('name'),email:values.get('email'),phone:values.get('phone'),address:[values.get('address'),values.get('apartment'),values.get('city'),values.get('province'),values.get('postal')].filter(Boolean).join(', '),payment:values.get('payment')==='card'?'Card — arrange on WhatsApp':'Cash on delivery',subtotal:money(result.subtotal)};
    Object.entries(fields).forEach(([key,value])=>confirmation.querySelectorAll('[data-confirm='+key+']').forEach(el=>el.textContent=value));
    layout.hidden=true;confirmation.hidden=false;confirmation.focus();confirmation.scrollIntoView({behavior:'smooth',block:'start'});
    }catch(problem){error.textContent=problem.name==='TimeoutError'?'Could not confirm submission. Please retry; your bag is saved.':(problem instanceof TypeError?'Connection failed. Please check your connection and retry.':problem.message);}
    finally{sending=false;button.disabled=!eligible;button.textContent='Place Order →';}
  });
  document.querySelector('#back-to-checkout').addEventListener('click',()=>{document.querySelector('.checkout-confirm').hidden=true;refresh();form.elements.name.focus();});
  window.addEventListener('storage',event=>{if(!event.key||event.key===bagKey)refresh();});
  window.addEventListener('roset:cart-updated',()=>{if(products.length){document.querySelector('.checkout-confirm').hidden=true;refresh();}});
  readCatalog().then(items=>{products=items;refresh();initializeCart(items);document.querySelector('#checkout-loading').hidden=true;}).catch(()=>{document.querySelector('#checkout-loading').textContent='The shopping bag could not load. Please refresh and try again.';});
})();
