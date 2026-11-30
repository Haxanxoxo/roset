const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root = __dirname;
const fail = (message, status=400) => Object.assign(new Error(message), {status});
const provinces = ['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan','Islamabad Capital Territory','Azad Jammu and Kashmir','Gilgit-Baltistan'];
function validateOrder(body, catalog) {
  if (!body || typeof body !== 'object' || body.consent !== true) throw fail('Please accept the terms and contact consent.');
  const customer = {};
  for (const [key,max,required] of [['name',100,true],['email',254,true],['phone',20,true],['address',200,true],['apartment',150,false],['city',80,true],['province',80,true],['postal',5,false],['notes',500,false]]) {
    const value = body[key] ?? '';
    if (typeof value !== 'string' || value.length>max || (required && !value.trim()) || /[\x00-\x08\x0b-\x1f\x7f]/.test(value)) throw fail('Please check your '+key+'.');
    customer[key] = value.trim();
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(customer.email)) throw fail('Please enter a valid email.');
  customer.phone=customer.phone.replace(/[\s()+-]/g,'');
  if (!/^(?:03\d{9}|923\d{9})$/.test(customer.phone)) throw fail('Please enter a Pakistani mobile number.');
  if (!provinces.includes(customer.province) || (customer.postal && !/^\d{5}$/.test(customer.postal))) throw fail('Please check your delivery address.');
  if (!['cod','card'].includes(body.payment)) throw fail('Please select a payment preference.');
  if (!Array.isArray(body.items) || !body.items.length || body.items.length>68) throw fail('Please check your shopping bag.');
  const seen=new Set();
  const items=body.items.map(item=>{
    const product=catalog.find(p=>p.id===item?.id);
    if (!product || seen.has(item.id) || !Number.isInteger(item.qty) || item.qty<1 || item.qty>20) throw fail('An item or quantity is invalid (maximum 20 per bag).');
    seen.add(item.id);
    const price=Number(product.price);
    if (!Number.isFinite(price) || price<=0 || !Number.isSafeInteger(Math.round(price*100))) throw fail('An item is awaiting its price. Please edit your bag.');
    return {id:product.id,name:product.name,qty:item.qty,unitCents:Math.round(price*100)};
  });
  const subtotal=items.reduce((sum,item)=>sum+item.unitCents*item.qty,0);
  if (!Number.isSafeInteger(subtotal)) throw fail('Invalid total.');
  return {customer,items,subtotal,payment:body.payment};
}
function emailFor(order, reference, env) {
  const money=cents=>'PKR '+(cents/100).toLocaleString('en-PK',{minimumFractionDigits:2});
  const c=order.customer;
  const whatsapp=c.phone.startsWith('0')?'92'+c.phone.slice(1):c.phone;
  const text=[`ROSET ORDER INQUIRY ${reference}`, 'Pending manual confirmation. No payment collected.', '',
    ...Object.entries(c).map(([key,value])=>`${key}: ${value || '—'}`), 'country: Pakistan',
    `WhatsApp: https://wa.me/${whatsapp}`, '',
    `Payment preference: ${order.payment==='card'?'Card — arrange securely via WhatsApp':'Cash on delivery'}`, '',
    ...order.items.map(i=>`${i.name} (${i.id}) × ${i.qty} — ${money(i.unitCents*i.qty)} (${money(i.unitCents)} each)`),
    '',`Items subtotal: ${money(order.subtotal)}`, 'Delivery charges and final total: confirm with customer on WhatsApp.'].join('\n');
  return {from:env.RESEND_FROM,to:[env.ORDER_EMAIL_TO],reply_to:c.email,subject:`Roset inquiry ${reference}`,text};
}
function isAllowedOrigin(origin, env) {
  if (!origin || typeof origin !== 'string') return false;
  const configured = (env.SITE_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
  if (configured.includes(origin)) return true;
  try {
    const url = new URL(origin);
    const host = url.hostname.toLowerCase();
    if (host === 'rosetbags.com' || host === 'www.rosetbags.com') return true;
    if (host === 'localhost' || host === '127.0.0.1') return true;
    if (host.endsWith('.vercel.app')) return true;
  } catch {
    return false;
  }
  return false;
}

function createServer({env=process.env,send=fetch}={}) {
  const attempts=new Map();
  const mime={'.txt':'text/plain; charset=utf-8','.xml':'application/xml','.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.avif':'image/avif','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2'};
  const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
  return http.createServer(async(req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff');
    try {
      const pathname=new URL(req.url,'http://localhost').pathname;
      if (pathname==='/api/orders') {
        if (req.method!=='POST') return json(res,405,{error:'Use POST.'});
        if (!isAllowedOrigin(req.headers.origin, env)) throw fail('Open checkout from the configured website address.',403);
        if (!(req.headers['content-type']||'').startsWith('application/json')) throw fail('JSON required.',415);
        const now=Date.now();
        for(const [ip,entry] of attempts) if(entry.until<now) attempts.delete(ip);
        const ip=(env.VERCEL ? req.headers['x-real-ip'] : null) || req.socket?.remoteAddress || 'unknown';
        const entry=attempts.get(ip)||{count:0,until:now+60000};
        attempts.set(ip,entry);
        if (++entry.count>10) throw fail('Too many requests. Please wait a minute.',429);
        let body=req.body;
        if (body === undefined) {
          const chunks=[];let bytes=0;
          for await(const chunk of req){bytes+=Buffer.byteLength(chunk);if(bytes>16384)throw fail('Request too large.',413);chunks.push(Buffer.from(chunk));}
          body=Buffer.concat(chunks).toString('utf8');
        }
        if(Buffer.byteLength(typeof body==='string'?body:JSON.stringify(body))>16384)throw fail('Request too large.',413);
        if(typeof body==='string'){try{body=JSON.parse(body);}catch{throw fail('Invalid request.');}}
        if(!body || typeof body!=='object')throw fail('Invalid request.');
        if (!/^[a-f0-9-]{36}$/i.test(body.requestId||'')) throw fail('Refresh checkout and try again.');
        const catalog=JSON.parse(await fs.readFile(path.join(root,'products.json'),'utf8'));
        const order=validateOrder(body,catalog);
        if (!env.RESEND_API_KEY || !env.RESEND_FROM || !env.ORDER_EMAIL_TO) throw fail('Ordering is not connected yet. Please try again later.',503);
        // Stable reference and provider idempotency prevent double emails on retries.
        const digest=createHash('sha256').update(body.requestId+JSON.stringify(order)).digest('hex');
        const reference='RS-'+digest.slice(0,12).toUpperCase();
        let response;
        try {response=await send('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'roset-'+digest},body:JSON.stringify(emailFor(order,reference,env)),signal:AbortSignal.timeout(15000)});}catch{throw fail('Could not confirm submission. Please retry; your bag is saved.',502);}
        const result=await response.json().catch(()=>null);
        if (!response.ok || !result?.id) throw fail('Your inquiry could not be sent. Please try again shortly.',502);
        return json(res,200,{reference,subtotal:order.subtotal});
      }
      if (!['GET','HEAD'].includes(req.method)) throw fail('Method not allowed.',405);
      const relative=decodeURIComponent(pathname==='/'?'/index.html':pathname).slice(1);
      const parts=relative.split(/[\\/]/);
      const ext=path.extname(relative).toLowerCase();
      // Only public frontend files; never expose env, backend, scripts or private config.
      if(parts.some(p=>p.startsWith('.')) || !mime[ext] || (ext==='.json'&&!['products.json','info-pages.json'].includes(relative)) || (parts.length>1&&!['images','css','js'].includes(parts[0]))) throw fail('Not found.',404);
      const filename=path.resolve(root,relative);
      if(!filename.startsWith(root+path.sep)) throw fail('Not found.',404);
      let data=await fs.readFile(filename).catch(()=>{throw fail('Not found.',404);});
      if(relative==='product.html') {
        const id=new URL(req.url,'http://localhost').searchParams.get('id');
        const catalog=JSON.parse(await fs.readFile(path.join(root,'products.json'),'utf8'));
        const product=catalog.find(p=>p.id===id);
        if(!product) throw fail('Product not found.',404);
        const escape=value=>String(value).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
        const url='https://rosetbags.com/product.html?id='+encodeURIComponent(id);
        let html=data.toString().replace(/<title>[\s\S]*?<\/title>/,'<title>'+escape(product.seoTitle)+'</title>')
          .replace(/<meta name="description"[^>]*>/g,'<meta name="description" content="'+escape(product.description)+'">')
          .replace(/<link rel="canonical"[^>]*>/g,'<link rel="canonical" href="'+escape(url)+'">')
          .replace(/<meta property="og:(title|description|url)"[^>]*>/g,'')
          .replace(/(<h1[^>]*>)[\s\S]*?(<\/h1>)/,'$1'+escape(product.name)+'$2')
          .replace('<p class="pdp-description"></p>','<p class="pdp-description">'+escape(product.description)+'</p>');
        const schema={'@context':'https://schema.org','@type':'Product',name:product.name,description:product.description,image:product.images.map(i=>'https://rosetbags.com/'+i),sku:product.id,url};
        if(Number(product.price)>0)schema.offers={'@type':'Offer',priceCurrency:'PKR',price:Number(product.price),url};
        html=html.replace('</head>','<meta property="og:title" content="'+escape(product.name)+'"><meta property="og:description" content="'+escape(product.description)+'"><meta property="og:url" content="'+escape(url)+'"><script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script></head>');
        data=Buffer.from(html);
      }
      res.writeHead(200,{'Content-Type':mime[ext]});res.end(req.method==='HEAD'?undefined:data);
    } catch(error) {json(res,error.status||500,{error:error.status?error.message:'Something went wrong. Please try again.'});}
  });
}
if(require.main===module) createServer().listen(Number(process.env.PORT)||3000,()=>console.log('Roset running on port '+(process.env.PORT||3000)));
module.exports={createServer,validateOrder,emailFor};
