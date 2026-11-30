const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createServer,validateOrder,emailFor}=require('./server.cjs');
const catalog=require('./products.json');
const env={SITE_ORIGIN:'http://localhost:3000',RESEND_API_KEY:'test-only',RESEND_FROM:'Roset <onboarding@resend.dev>',ORDER_EMAIL_TO:'shoproset.official@gmail.com'};
const sample=()=>({requestId:'12345678-1234-1234-1234-123456789012',consent:true,name:'Test Customer',email:'test@example.com',phone:'03001234567',address:'Test street',city:'Karachi',province:'Sindh',payment:'card',items:[{id:'product-6',qty:2},{id:'product-10',qty:1}],subtotal:1});
test('catalog is authoritative; invalid quantities and pending prices are blocked',()=>{
  assert.equal(validateOrder(sample(),catalog).subtotal,2349800);
  for(const qty of [0,-1,1.5,21,'2']) assert.throws(()=>validateOrder({...sample(),items:[{id:'product-6',qty}]},catalog));
  assert.throws(()=>validateOrder({...sample(),items:[{id:'product-5',qty:1}]},catalog));
  assert.throws(()=>validateOrder({...sample(),consent:false},catalog));
  assert.throws(()=>validateOrder({...sample(),phone:'123'},catalog));
  const mail=emailFor(validateOrder(sample(),catalog),'RS-TEST',env);
  assert.match(mail.text,/https:\/\/wa.me\/923001234567/);
  assert.match(mail.text,/Card — arrange securely via WhatsApp/);
  assert.equal(mail.reply_to,'test@example.com');
});
test('API sends only via backend; errors, origin and private files are protected',async()=>{
  const sent=[];let ok=true;
  const server=createServer({env,send:async(url,options)=>{sent.push({url,options});return {ok,json:async()=>ok?{id:'mock-email-id'}:{error:'provider failure'}};}});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  const post=(data=sample(),origin=env.SITE_ORIGIN)=>fetch(base+'/api/orders',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify(data)});
  try{
    const result=await post();assert.equal(result.status,200);assert.equal((await result.json()).subtotal,2349800);
    await post();assert.equal(sent[0].options.headers['Idempotency-Key'],sent[1].options.headers['Idempotency-Key']);
    assert.equal(JSON.parse(sent[0].options.body).to[0],env.ORDER_EMAIL_TO);
    ok=false;assert.equal((await post()).status,502);
    assert.equal((await post(sample(),'https://other.example')).status,403);
    for(const file of ['.env','.env.example','server.cjs','package.json','images/../.env']) assert.equal((await fetch(base+'/'+file)).status,404,file);
    assert.equal((await fetch(base+'/checkout.html')).status,200);
  }finally{await new Promise(resolve=>server.close(resolve));}
});
test('missing configuration never claims success',async()=>{
  const server=createServer({env:{SITE_ORIGIN:env.SITE_ORIGIN},send:()=>{throw Error('Must not send');}});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  try{const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/orders',{method:'POST',headers:{Origin:env.SITE_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify(sample())});assert.equal(res.status,503);}
  finally{await new Promise(resolve=>server.close(resolve));}
});
