// Edit info-pages.json, then run node build-info-pages.cjs.
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const write = (name, text) => fs.writeFileSync(path.join(root, name), text);
const pages = JSON.parse(read('info-pages.json'));
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels = {about:'About Roset',contact:'Contact Us',faq:'FAQs',shipping:'Shipping & Delivery',returns:'Returns & Exchange',privacy:'Privacy Policy',terms:'Terms & Conditions'};
const links = Object.entries(labels).map(([slug,label]) => `<a href="${slug}.html">${escape(label)}</a>`).join('\n');
const footer = `<footer class="site-footer"><div class="footer-top"><div class="footer-brand"><div class="footer-logo">ROSET</div><p class="footer-note">Everyday companions. Occasion favourites.<br>Discover a bag that feels like you.</p></div><div class="footer-links"><div class="footer-col"><div class="footer-col-title">Roset & Customer Care</div>${links}</div><div class="footer-col"><div class="footer-col-title">The Collection</div><a href="shop-all.html">Shop all bags</a><a href="shop-all.html?style=Tote">Totes</a><a href="shop-all.html?style=Shoulder%20bag">Shoulder bags</a><a href="shop-all.html?style=Crossbody">Crossbody bags</a><a href="shop-all.html?style=Clutch">Clutches</a></div></div><div class="footer-news"><h3 class="footer-news-title">Find your next favourite.</h3><p class="footer-note">From everyday textures to evening sparkle, explore the Roset collection.</p><a href="shop-all.html">Explore all bags &rarr;</a></div></div><div class="footer-bottom"><div><div class="footer-currency"><span class="flag-pk"></span> Pakistan (PKR)</div><div class="footer-copy">Copyright &copy; ${new Date().getFullYear()}, ROSET. <a href="terms.html">Terms & Conditions</a> &middot; <a href="privacy.html">Privacy Policy</a></div></div></div></footer>`;
const product = read('product.html');
const header = product.match(/<header class="shop-header">[\s\S]*?<\/header>/)[0];
for (const [slug, page] of Object.entries(pages)) {
  const nav = Object.entries(labels).map(([key,label]) => `<a href="${key}.html"${key === slug ? ' aria-current="page"' : ''}>${escape(label)}</a>`).join('');
  const sections = page.sections.map(([title,body]) => slug === 'faq'
    ? `<details class="info-faq"><summary>${escape(title)}</summary><p>${escape(body)}</p></details>`
    : `<section class="info-section"><h2>${escape(title)}</h2><p>${escape(body)}</p></section>`).join('\n');
  const form = slug === 'contact' ? `<form class="contact-preview" aria-label="Contact form preview"><h2>Send a note</h2><p>Form preview only. Messaging will be enabled before launch.</p><fieldset disabled style="border:0;padding:0;margin:0"><label for="contact-name">Your name</label><input id="contact-name" name="name" autocomplete="name" placeholder="Your name"><label for="contact-email">Email address</label><input id="contact-email" name="email" type="email" autocomplete="email" placeholder="you@example.com"><label for="contact-message">How can we help?</label><textarea id="contact-message" name="message" rows="5" placeholder="Tell us which bag you have in mind"></textarea><button type="submit">Messaging coming soon</button></fieldset></form>` : '';
  write(`${slug}.html`, `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(labels[slug])} | ROSET</title><meta name="description" content="${escape(page.intro)}"><link href="https://fonts.googleapis.com/css2?family=Faculty+Glyphic&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="css/roset.css"><link rel="stylesheet" href="css/shop-all.css"><link rel="stylesheet" href="css/cart.css"><link rel="stylesheet" href="css/info-pages.css"><link rel="stylesheet" href="css/site-ui.css"></head>
<body class="info-page">${header}<main class="info-main"><div class="info-crumb"><a href="index.html">Home</a> / ${escape(labels[slug])}</div><div class="info-hero"><p class="info-eyebrow">${escape(page.eyebrow)}</p><h1>${escape(page.title)}</h1><p class="info-intro">${escape(page.intro)}</p></div><div class="info-layout"><nav class="info-nav" aria-label="Information pages">${nav}</nav><div class="info-copy">${page.draft ? '<aside class="info-note"><strong>Preview information</strong><br>Sample details and draft content. These details will be confirmed before online ordering opens.</aside>' : ''}${page.image ? `<img class="story-image" src="${escape(page.image)}" alt="A tan ring-handle bag carried outside a sunlit cafe" width="1024" height="1536">` : ''}${sections}${form}<a class="info-cta" href="${slug === 'about' ? 'shop-all.html' : 'contact.html'}">${slug === 'about' ? 'Explore the collection' : slug === 'contact' ? 'Contact details above' : 'Visit customer care'} &rarr;</a></div></div></main>${footer}<script src="js/catalog.js"></script><script src="js/cart.js"></script><script src="js/info-pages.js"></script><script src="js/site-ui.js"></script></body></html>`);
}
for (const name of ['index.html','shop-all.html','product.html','cream-cognac-crescent.html']) {
  let html = read(name).replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, footer);
  // Remove unsupported demo service promises while linking the new help pages.
  const titles = ['Bag care','Delivery information','Explore the details','Questions?'];
  const bodies = ['Store thoughtfully and follow material-specific care guidance.','<a href="shipping.html">Read our delivery information</a>','Browse product photos and design details before choosing.','<a href="faq.html">Visit our frequently asked questions</a>'];
  html = html.replace(/<div class="features-strip">[\s\S]*?(?=\s*<!-- FOOTER -->)/, match => {
    let i=0,j=0;
    return match.replace(/(<div class="feature-title">)[\s\S]*?(<\/div>)/g, (_,a,b)=>a+(titles[i++]||'Roset')+b).replace(/(<div class="feature-text">)[\s\S]*?(<\/div>)/g, (_,a,b)=>a+(bodies[j++]||'Explore the collection.')+b);
  });
  if (name === 'index.html') {
    html = html.replace(/<a class="btn-about" href="shop-all.html">Explore the collection<\/a>/, '<a class="btn-about" href="about.html">Discover our story</a>');
    html = html.replace(/<button([^>]*?)>OUR STORY<\/button>/gi, '<a$1 href="about.html">OUR STORY</a>');
    html = html.replace(/<a([^>]*?)href="#"([^>]*?)>Our story<\/a>/gi, '<a$1href="about.html"$2>Our story</a>');
  }
  html = html.replace('The store lists an estimated delivery time of 3–5 days after dispatch. Shipping charges and the return window are still to be confirmed.', 'Read our <a href="shipping.html">shipping information</a> and <a href="returns.html">returns &amp; exchange draft</a>. Final delivery charges and policy details will be confirmed before orders open.');
  write(name, html);
}
console.log('Built 7 information pages and updated shared footer links.');
