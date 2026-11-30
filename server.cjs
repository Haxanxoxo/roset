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
  const money = cents => 'PKR ' + (cents / 100).toLocaleString('en-PK', { minimumFractionDigits: 2 });
  const c = order.customer;
  const whatsapp = c.phone.startsWith('0') ? '92' + c.phone.slice(1) : c.phone;
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Salam ${c.name}, thank you for your order inquiry ${reference} on Roset. We are confirming availability for your bag.`)}`;
  const paymentLabel = order.payment === 'card' ? 'Card — arrange securely via WhatsApp' : 'Cash on delivery';

  const text = [
    `ROSET ORDER INQUIRY ${reference}`,
    'Pending manual confirmation. No payment collected.',
    '',
    ...Object.entries(c).map(([key, value]) => `${key}: ${value || '—'}`),
    'country: Pakistan',
    `WhatsApp: https://wa.me/${whatsapp}`,
    '',
    `Payment preference: ${paymentLabel}`,
    '',
    ...order.items.map(i => `${i.name} (${i.id}) × ${i.qty} — ${money(i.unitCents * i.qty)} (${money(i.unitCents)} each)`),
    '',
    `Items subtotal: ${money(order.subtotal)}`,
    'Delivery charges and final total: confirm with customer on WhatsApp.'
  ].join('\n');

  const itemsHtml = order.items.map(item => `
    <tr>
      <td style="padding:14px 16px;border-bottom:1px solid #f0eae4;font-size:14px;color:#2c211b;">
        <strong>${item.name}</strong><br>
        <span style="font-size:12px;color:#857567;">SKU: ${item.id}</span>
      </td>
      <td style="padding:14px 16px;border-bottom:1px solid #f0eae4;font-size:14px;color:#493c34;text-align:center;">${item.qty}</td>
      <td style="padding:14px 16px;border-bottom:1px solid #f0eae4;font-size:14px;color:#493c34;text-align:right;">${money(item.unitCents)}</td>
      <td style="padding:14px 16px;border-bottom:1px solid #f0eae4;font-size:14px;font-weight:600;color:#2c211b;text-align:right;">${money(item.unitCents * item.qty)}</td>
    </tr>
  `).join('');

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Roset Inquiry ${reference}</title>
</head>
<body style="margin:0;padding:0;background-color:#f6f3ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;color:#3b2b22;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#f6f3ee;padding:30px 10px;">
    <tr>
      <td align="center">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.06);">
          <tr>
            <td style="background-color:#2c211b;padding:32px 24px;text-align:center;">
              <h1 style="margin:0;font-size:28px;letter-spacing:5px;font-weight:700;color:#ffffff;text-transform:uppercase;">ROSET</h1>
              <p style="margin:6px 0 0;font-size:12px;letter-spacing:2px;color:#d9cfc5;text-transform:uppercase;">Luxury Handbags &amp; Accessories · Pakistan</p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#faf7f3;padding:20px 28px;border-bottom:1px solid #ede7df;">
              <span style="display:inline-block;background:#3b2b22;color:#ffffff;font-size:11px;font-weight:600;padding:4px 10px;border-radius:4px;letter-spacing:1px;">NEW ORDER INQUIRY</span>
              <h2 style="margin:10px 0 4px;font-size:20px;color:#2c211b;font-weight:600;">Reference: ${reference}</h2>
              <p style="margin:0;font-size:13px;color:#7d7063;">Pending confirmation on WhatsApp · No online payment taken</p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px 12px;text-align:center;">
              <a href="${whatsappUrl}" target="_blank" style="display:inline-block;background-color:#25d366;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:14px 28px;border-radius:8px;box-shadow:0 3px 10px rgba(37,211,102,0.3);">
                💬 Open WhatsApp Chat with Customer &rarr;
              </a>
              <p style="margin:8px 0 0;font-size:12px;color:#8a7e72;">Customer Phone: ${c.phone} · Click to start chat directly</p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px 24px;">
              <h3 style="margin:0 0 14px;font-size:14px;text-transform:uppercase;letter-spacing:1px;color:#857567;border-bottom:2px solid #ede7df;padding-bottom:6px;">Customer &amp; Delivery Details</h3>
              <table width="100%" border="0" cellspacing="0" cellpadding="6" style="font-size:14px;">
                <tr>
                  <td width="35%" style="color:#7d7063;padding:6px 0;">Customer Name:</td>
                  <td style="font-weight:600;color:#2c211b;padding:6px 0;">${c.name}</td>
                </tr>
                <tr>
                  <td style="color:#7d7063;padding:6px 0;">WhatsApp Number:</td>
                  <td style="color:#2c211b;padding:6px 0;"><strong>${c.phone}</strong> (<a href="${whatsappUrl}" style="color:#25d366;text-decoration:none;font-weight:600;">Chat on WhatsApp</a>)</td>
                </tr>
                <tr>
                  <td style="color:#7d7063;padding:6px 0;">Email Address:</td>
                  <td style="color:#2c211b;padding:6px 0;"><a href="mailto:${c.email}" style="color:#3b2b22;text-decoration:none;">${c.email}</a></td>
                </tr>
                <tr>
                  <td style="color:#7d7063;padding:6px 0;vertical-align:top;">Delivery Address:</td>
                  <td style="color:#2c211b;padding:6px 0;line-height:1.5;">
                    ${c.address}${c.apartment ? '<br>' + c.apartment : ''}<br>
                    <strong>${c.city}</strong>, ${c.province} ${c.postal ? ' - ' + c.postal : ''}<br>
                    Pakistan
                  </td>
                </tr>
                <tr>
                  <td style="color:#7d7063;padding:6px 0;">Payment Method:</td>
                  <td style="padding:6px 0;">
                    <span style="display:inline-block;background:${order.payment === 'cod' ? '#eef7f0' : '#f0f4f9'};color:${order.payment === 'cod' ? '#25793e' : '#235999'};font-weight:600;padding:3px 8px;border-radius:4px;font-size:13px;">
                      ${order.payment === 'cod' ? '💵 Cash on Delivery (COD)' : '💳 Card (Arrange on WhatsApp)'}
                    </span>
                  </td>
                </tr>
                ${c.notes ? `
                <tr>
                  <td style="color:#7d7063;padding:6px 0;vertical-align:top;">Delivery Notes:</td>
                  <td style="color:#594d43;padding:6px 0;font-style:italic;">"${c.notes}"</td>
                </tr>
                ` : ''}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 24px;">
              <h3 style="margin:0 0 14px;font-size:14px;text-transform:uppercase;letter-spacing:1px;color:#857567;border-bottom:2px solid #ede7df;padding-bottom:6px;">Items in Inquiry</h3>
              <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border:1px solid #ede7df;border-radius:8px;overflow:hidden;">
                <thead>
                  <tr style="background-color:#faf7f3;">
                    <th align="left" style="padding:12px 16px;font-size:12px;color:#7d7063;text-transform:uppercase;font-weight:600;">Bag</th>
                    <th align="center" style="padding:12px 16px;font-size:12px;color:#7d7063;text-transform:uppercase;font-weight:600;">Qty</th>
                    <th align="right" style="padding:12px 16px;font-size:12px;color:#7d7063;text-transform:uppercase;font-weight:600;">Unit Price</th>
                    <th align="right" style="padding:12px 16px;font-size:12px;color:#7d7063;text-transform:uppercase;font-weight:600;">Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHtml}
                </tbody>
                <tfoot>
                  <tr style="background-color:#faf7f3;">
                    <td colspan="3" align="right" style="padding:14px 16px;font-size:14px;font-weight:600;color:#2c211b;">Items Subtotal:</td>
                    <td align="right" style="padding:14px 16px;font-size:16px;font-weight:700;color:#2c211b;">${money(order.subtotal)}</td>
                  </tr>
                  <tr>
                    <td colspan="3" align="right" style="padding:10px 16px;font-size:13px;color:#7d7063;border-top:1px solid #f0eae4;">Delivery Charges:</td>
                    <td align="right" style="padding:10px 16px;font-size:13px;color:#7d7063;border-top:1px solid #f0eae4;font-style:italic;">To be confirmed with customer</td>
                  </tr>
                </tfoot>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 30px;">
              <div style="background-color:#fbf9f6;border-left:4px solid #3b2b22;padding:16px 20px;border-radius:0 8px 8px 0;">
                <h4 style="margin:0 0 6px;font-size:14px;color:#2c211b;">Next Step:</h4>
                <p style="margin:0;font-size:13px;line-height:1.6;color:#6b5d50;">
                  Click the green WhatsApp button above to message the customer, confirm their address and bag availability, quote the delivery charge, and dispatch their parcel!
                </p>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f1ece5;padding:22px 28px;text-align:center;font-size:12px;color:#85776a;line-height:1.6;">
              <strong>Roset Online Store</strong> · <a href="https://www.rosetbags.com" style="color:#3b2b22;text-decoration:none;">www.rosetbags.com</a><br>
              Inquiry notification system · Pakistan
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    from: env.RESEND_FROM,
    to: [env.ORDER_EMAIL_TO],
    reply_to: c.email,
    subject: `Roset Order Inquiry ${reference} - ${c.name} (${c.city})`,
    text,
    html
  };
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
