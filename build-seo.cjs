const fs = require('node:fs');
const path = require('node:path');

const origin = 'https://www.rosetbags.com';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slugId = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const products = JSON.parse(fs.readFileSync('products.json', 'utf8'));
const productById = new Map(products.map(p => [p.id, p]));

const guides = [
  ...require('./seo-guides-part1.cjs'),
  ...require('./seo-guides-part2.cjs'),
  ...require('./seo-guides-part3.cjs')
];

const formatPkr = price => {
  const n = Number(price);
  if (!Number.isFinite(n) || n <= 0) return 'Price coming soon';
  return 'PKR ' + n.toLocaleString('en-PK');
};

// Clean template from about.html (strip any stray social links inside .info-nav)
let template = fs.readFileSync('about.html', 'utf8');
template = template.replace(
  /(<nav class="info-nav"[\s\S]*?)(\s*<a href="https:\/\/www\.instagram\.com\/roset\.bags"[\s\S]*?<a href="https:\/\/www\.facebook\.com\/people\/ROS%C3%88T\/61595736040395\/"[^>]*>Facebook<\/a>)/gi,
  '$1'
);

function meta(html, title, description, url, schemaJson = null, extra = {}) {
  html = html.replace(/<meta[^>]*(?:property="og:[^"]*"|name="twitter:[^"]*"|name="keywords")[^>]*>/gi, '');
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`)
    .replace(/<meta[^>]*name="description"[^>]*>/gi, '')
    .replace(/<link[^>]*rel="(?:canonical|icon|shortcut icon|apple-touch-icon)"[^>]*>/gi, '')
    .replace(/<script[^>]*id="seo-schema"[^>]*>[\s\S]*?<\/script>/gi, '');

  const gVerify = url === origin + '/' ? '\n<meta name="google-site-verification" content="3ichC0Xfv5BbraC_zZqmzEIgN2m5oNmnO5EoDgm-e7M">' : '';
  const kwTag = extra.keywords ? `\n<meta name="keywords" content="${esc(extra.keywords)}">` : '';
  const ogType = extra.ogType || 'website';
  const ogImage = extra.image || (origin + '/images/roset-hero.avif');
  const schemaTag = schemaJson ? `\n<script id="seo-schema" type="application/ld+json">${JSON.stringify(schemaJson)}</script>` : '';
  const favicons = `\n<link rel="icon" type="image/png" sizes="192x192" href="images/favicon-192x192.png">\n<link rel="icon" type="image/png" sizes="32x32" href="images/favicon-32x32.png">\n<link rel="apple-touch-icon" sizes="180x180" href="images/apple-touch-icon.png">\n<link rel="shortcut icon" href="images/favicon.jpg">`;

  return html.replace('</head>', `
<meta name="description" content="${esc(description)}">${kwTag}
<link rel="canonical" href="${esc(url)}">${favicons}${gVerify}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:type" content="${esc(ogType)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:site_name" content="Roset">
<meta property="og:locale" content="en_PK">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImage)}">${schemaTag}
</head>`);
}

const allGuideLinks = guides.map(g => `<li><a href="guide-${g.slug}.html">${esc(g.title)}</a></li>`).join('\n');

// Build every detailed guide page
for (const guide of guides) {
  const guideUrl = `${origin}/guide-${guide.slug}.html`;
  const wordCount = [
    guide.title,
    guide.intro,
    ...(guide.sections || []).flat(),
    ...(guide.checklist || []),
    ...(guide.faqs || []).flat()
  ].join(' ').split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(4, Math.ceil(wordCount / 180));

  const tocItems = [
    ...(guide.sections || []).map(([heading]) => [slugId(heading), heading]),
    ...(guide.checklist?.length ? [['practical-checklist', 'Practical Buyer Checklist']] : []),
    ...(guide.tableRows?.length ? [['comparison-matrix', guide.tableTitle || 'Quick Reference Matrix']] : []),
    ...(guide.picks?.length ? [['curated-picks', 'Featured Roset Bags in This Guide']] : []),
    ...(guide.faqs?.length ? [['guide-faqs', 'Frequently Asked Questions']] : [])
  ];

  const highlightsHtml = guide.highlights?.length
    ? `\n    <div class="guide-highlights">\n${guide.highlights.map(([label, text]) =>
        `      <div class="guide-highlight-card">\n        <strong>${esc(label)}</strong>\n        <span>${esc(text)}</span>\n      </div>`
      ).join('\n')}\n    </div>`
    : '';

  const tocHtml = tocItems.length
    ? `\n    <nav class="guide-toc" aria-label="Guide contents">\n      <h2>In This Guide</h2>\n      <ol>\n${tocItems.map(([id, label]) =>
        `        <li><a href="#${esc(id)}">${esc(label)}</a></li>`
      ).join('\n')}\n      </ol>\n    </nav>`
    : '';

  const sectionsHtml = (guide.sections || []).map(([heading, ...paragraphs]) => {
    const id = slugId(heading);
    const paras = paragraphs.map(p => `        <p>${esc(p)}</p>`).join('\n');
    return `      <section class="guide-section">\n        <h2 id="${esc(id)}">${esc(heading)}</h2>\n${paras}\n      </section>`;
  }).join('\n');

  const checklistHtml = guide.checklist?.length
    ? `\n    <aside class="guide-checklist" id="practical-checklist">\n      <h2>Quick Practical Checklist</h2>\n      <ul>\n${guide.checklist.map(item =>
        `        <li>${esc(item)}</li>`
      ).join('\n')}\n      </ul>\n    </aside>`
    : '';

  const tableHtml = guide.tableRows?.length
    ? `\n    <section class="guide-table-section" id="comparison-matrix">\n      <h2>${esc(guide.tableTitle || 'Quick Comparison')}</h2>\n      <div class="guide-table-wrap">\n        <table class="guide-table">\n          <thead>\n            <tr>\n${guide.tableHeaders
      ? guide.tableHeaders.map(h => `              <th>${esc(h)}</th>`).join('\n')
      : guide.tableRows[0].map((_, idx) => `              <th>${idx === 0 ? 'Category / City' : idx === 1 ? 'Style / Focus' : idx === 2 ? 'Roset Pick' : 'Details'}</th>`).join('\n')
    }\n            </tr>\n          </thead>\n          <tbody>\n${guide.tableRows.map(row =>
            `            <tr>\n${row.map(cell => `              <td>${esc(cell)}</td>`).join('\n')}\n            </tr>`
          ).join('\n')}\n          </tbody>\n        </table>\n      </div>\n    </section>`
    : '';

  const picksList = (guide.picks || []).map(id => productById.get(id)).filter(Boolean);
  const picksHtml = picksList.length
    ? `\n    <section class="guide-picks" id="curated-picks">\n      <h2>Featured Roset Bags Recommended in This Guide</h2>\n      <div class="guide-picks-grid">\n${picksList.map(p =>
        `        <a class="guide-pick-card" href="product.html?id=${encodeURIComponent(p.id)}">\n          <img src="${esc(p.images[0] || 'images/roset-hero.avif')}" alt="${esc(p.name)} — ${esc((p.type || 'handbag').toLowerCase())} in Pakistan" loading="lazy">\n          <div class="guide-pick-info">\n            <span class="guide-pick-type">${esc(p.type || p.collection)}</span>\n            <strong class="guide-pick-name">${esc(p.name)}</strong>\n            <span class="guide-pick-price">${esc(formatPkr(p.price))}</span>\n          </div>\n        </a>`
      ).join('\n')}\n      </div>\n    </section>`
    : '';

  const faqsHtml = guide.faqs?.length
    ? `\n    <section class="guide-faq-section" id="guide-faqs">\n      <h2>Frequently Asked Questions</h2>\n${guide.faqs.map(([q, a]) =>
        `      <details class="info-faq">\n        <summary>${esc(q)}</summary>\n        <p>${esc(a)}</p>\n      </details>`
      ).join('\n')}\n    </section>`
    : '';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.intro,
    image: picksList[0]?.images?.[0] ? `${origin}/${picksList[0].images[0]}` : `${origin}/images/roset-hero.avif`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': guideUrl },
    author: { '@type': 'Organization', name: 'Roset Editorial Team', url: origin },
    publisher: {
      '@type': 'Organization',
      name: 'Roset Pakistan',
      logo: { '@type': 'ImageObject', url: `${origin}/images/roset-hero.avif` }
    },
    datePublished: guide.published || '2026-01-15T09:00:00+05:00',
    dateModified: '2026-12-01T12:00:00+05:00'
  };

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Bag Journal', item: `${origin}/blog.html` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: guideUrl }
    ]
  };

  const faqSchema = guide.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a }
        }))
      }
    : null;

  const schemas = faqSchema ? [articleSchema, breadcrumbsSchema, faqSchema] : [articleSchema, breadcrumbsSchema];

  const body = `
  <main class="info-main guide-shell">
    <div class="info-crumb"><a href="index.html">Home</a> / <a href="blog.html">Bag Journal</a> / <span>Guide</span></div>
    <div class="info-hero">
      <p class="info-eyebrow">${esc(guide.eyebrow || 'ROSET BAG JOURNAL')}</p>
      <h1>${esc(guide.title)}</h1>
      <p class="info-intro">${esc(guide.intro)}</p>
      <div class="guide-meta-bar">
        <span>By Roset Editorial Team</span>
        <span>·</span>
        <span>${readMins} min deep read</span>
        <span>·</span>
        <span>Pakistan Nationwide COD Guide</span>
      </div>
    </div>${highlightsHtml}${tocHtml}
    <article class="guide-article">
${sectionsHtml}
    </article>${checklistHtml}${tableHtml}${picksHtml}${faqsHtml}
    <div class="guide-cta-box">
      <h2>Ready to choose your next Roset bag?</h2>
      <p>Compare multi-angle studio photos and transparent PKR prices across our 68-piece handbag collection. Express Cash on Delivery across Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, and 150+ cities in Pakistan.</p>
      <div class="guide-cta-actions">
        <a class="guide-btn-primary" href="shop-all.html">Browse All Handbags &rarr;</a>
        <a class="guide-btn-secondary" href="shop-all.html?style=Clutch">Explore Bridal Clutches</a>
        <a class="guide-btn-secondary" href="contact.html">Ask WhatsApp Concierge</a>
      </div>
    </div>
    <section class="guide-more">
      <h2 style="font-size:20px;margin:28px 0 12px;color:#2c211b">Explore All 18 Pakistan Handbag &amp; City Guides</h2>
      <ul class="journal-links-grid">
${allGuideLinks}
      </ul>
    </section>
  </main>`;

  const guideHtml = meta(
    template.replace(/<main[\s\S]*?<\/main>/, body),
    `${guide.title} | Roset Pakistan`,
    guide.intro,
    guideUrl,
    schemas,
    {
      keywords: guide.keywords,
      ogType: 'article',
      image: picksList[0]?.images?.[0] ? `${origin}/${picksList[0].images[0]}` : `${origin}/images/roset-hero.avif`
    }
  );

  fs.writeFileSync(`guide-${guide.slug}.html`, guideHtml);
}

// Categorized Blog Index Page
const citySlugs = new Set(['karachi-handbags', 'lahore-handbags', 'islamabad-rawalpindi-handbags', 'faisalabad-multan-peshawar-handbags', 'karachi-lahore-islamabad-handbag-shopping']);
const cityGuides = guides.filter(g => citySlugs.has(g.slug));
const styleGuides = guides.filter(g => !citySlugs.has(g.slug));

const renderCards = list => list.map(g => `
        <article style="border:1px solid #e4ddd4;border-radius:10px;padding:24px;background:#fff;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <p style="font-size:11px;font-weight:600;letter-spacing:0.12em;color:#826c57;text-transform:uppercase;margin-bottom:8px;">${esc(g.eyebrow || 'Style Guide')}</p>
            <h3 style="font-size:17px;font-weight:600;line-height:1.45;margin:0 0 10px;color:#2c211b"><a href="guide-${esc(g.slug)}.html" style="color:inherit;text-decoration:none;">${esc(g.title)}</a></h3>
            <p style="font-size:13.5px;line-height:1.7;color:#5c4d3e;margin:0;">${esc(g.intro)}</p>
          </div>
          <a href="guide-${esc(g.slug)}.html" style="display:inline-block;margin-top:16px;color:#3b2b22;font-size:13px;font-weight:600;text-decoration:none;">Read complete guide &rarr;</a>
        </article>`).join('\n');

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'The Roset Bag Journal | Pakistan Handbag & City Shopping Guides',
  description: 'Explore 18 comprehensive guides for choosing, styling, caring for, and ordering luxury women’s handbags and bridal clutches across Karachi, Lahore, Islamabad, Faisalabad, and Pakistan.',
  url: `${origin}/blog.html`
};

fs.writeFileSync(
  'blog.html',
  meta(
    template.replace(/<main[\s\S]*?<\/main>/, `
  <main class="info-main">
    <div class="info-crumb"><a href="index.html">Home</a> / Bag Journal</div>
    <div class="info-hero">
      <p class="info-eyebrow">ROSET EDITORIAL &amp; LOCAL GUIDES</p>
      <h1>The Roset Bag Journal</h1>
      <p class="info-intro">Deep, practical handbooks to buying, styling, gifting, and caring for women’s luxury handbags and wedding clutches across Pakistan.</p>
    </div>
    <section style="margin-bottom:44px;">
      <h2 style="font:400 clamp(22px,2.8vw,30px)/1.3 'Faculty Glyphic',Georgia,serif;color:#2c211b;margin:0 0 18px;">City Shopping &amp; Nationwide Delivery Guides</h2>
      <div class="journal-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:22px;">
${renderCards(cityGuides)}
      </div>
    </section>
    <section>
      <h2 style="font:400 clamp(22px,2.8vw,30px)/1.3 'Faculty Glyphic',Georgia,serif;color:#2c211b;margin:0 0 18px;">Styling, Bridal Clutches, Care &amp; Buyer Handbooks</h2>
      <div class="journal-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:22px;">
${renderCards(styleGuides)}
      </div>
    </section>
  </main>`),
    'Handbag Buying Guides, City Shopping & Trends in Pakistan | Roset Journal',
    'Explore 18 detailed guides for women’s handbags, work totes, crescent shoulder bags, and wedding clutches across Karachi, Lahore, Islamabad, Faisalabad & Pakistan.',
    `${origin}/blog.html`,
    blogSchema,
    { keywords: 'handbag guides pakistan, karachi lahore islamabad handbags, bridal clutch guide pakistan, tote vs shoulder bag, handbag care pakistan' }
  )
);

// Enrich products.json SEO metadata while keeping catalog integrity intact
for (const p of products) {
  const styleLabel = p.type || 'Handbag';
  const colorLabel = p.colorName || (p.colors || []).join(' & ');
  const priceText = Number(p.price) > 0 ? ` — PKR ${Number(p.price).toLocaleString('en-PK')}` : '';
  p.seoTitle = `${p.name} (${styleLabel}) in Pakistan | Roset`;
  p.seoDescription = `Buy ${p.name}${colorLabel ? ' in ' + colorLabel : ''}${priceText} online in Pakistan. Luxury women’s ${styleLabel.toLowerCase()} with Cash on Delivery across Karachi, Lahore, Islamabad, Faisalabad & nationwide.`;
  if (p.profile && !p.description.includes(p.profile)) {
    p.description = p.description + ' ' + p.profile;
  }
}
fs.writeFileSync('products.json', JSON.stringify(products, null, 2) + '\n');
fs.writeFileSync(
  path.join(__dirname, 'js/catalog-preview.js'),
  '// Generated from products.json by build-seo.cjs.\n' +
  'window.rosetPreviewCatalog = ' + JSON.stringify(products) + ';\n'
);

// Homepage & Sitewide Schemas
const homeSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Roset',
    url: origin,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${origin}/shop-all.html?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    name: 'Roset Pakistan',
    alternateName: ['Roset Bags', 'Roset Luxury Handbags'],
    url: origin,
    logo: `${origin}/images/favicon-192x192.png`,
    image: `${origin}/images/roset-hero.avif`,
    sameAs: [
      'https://www.instagram.com/roset.bags',
      'https://www.facebook.com/people/ROS%C3%88T/61595736040395/'
    ],
    description: 'Pakistan’s premier destination for luxury women’s handbags, crescent shoulder bags, everyday work totes, and bridal wedding clutches with Cash on Delivery nationwide.',
    priceRange: 'PKR 3,500 - PKR 13,500',
    currenciesAccepted: 'PKR',
    paymentAccepted: 'Cash on Delivery, Bank Transfer, Card via WhatsApp',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PK',
      addressRegion: 'Sindh',
      addressLocality: 'Karachi'
    },
    areaServed: [
      'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad',
      'Multan', 'Peshawar', 'Sialkot', 'Gujranwala', 'Hyderabad',
      'Quetta', 'Bahawalpur', 'Abbottabad', 'Sargodha'
    ].map(city => ({ '@type': 'City', name: city })).concat([{ '@type': 'Country', name: 'Pakistan' }]),
    email: 'shoproset.official@gmail.com'
  }
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How can I order handbags online from Roset in Pakistan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Browse our collection, add your favourite bags to your shopping bag, and submit your delivery address and WhatsApp number at checkout. Our team confirms availability, delivery charges, and dispatch directly on WhatsApp.'
      }
    },
    {
      '@type': 'Question',
      name: 'Do you deliver to Karachi, Lahore, Islamabad, Faisalabad, Multan, and Peshawar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Roset delivers nationwide across Pakistan—including Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Sialkot, Hyderabad, Quetta, and 150+ cities via express courier.'
      }
    },
    {
      '@type': 'Question',
      name: 'Is Cash on Delivery (COD) available?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! Cash on Delivery is available across Pakistan so you can pay the courier rider when your parcel arrives.'
      }
    },
    {
      '@type': 'Question',
      name: 'What is the delivery time across Pakistan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Express delivery typically takes 2 to 3 working days for Karachi, Lahore, Islamabad, and Rawalpindi, and 3 to 5 working days for regional destinations.'
      }
    },
    {
      '@type': 'Question',
      name: 'How are Roset bags packaged?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every Roset bag is shipped with internal shape support inside a protective dust bag and cushioned outer box.'
      }
    }
  ]
};

// Update all core & info HTML pages cleanly
for (const file of fs.readdirSync('.').filter(f => f.endsWith('.html'))) {
  if (file.startsWith('guide-') || file === 'blog.html') continue;
  let html = fs.readFileSync(file, 'utf8');

  // Remove accidental social links inside .info-nav if present
  html = html.replace(
    /(<nav class="info-nav"[\s\S]*?)(\s*<a href="https:\/\/www\.instagram\.com\/roset\.bags"[\s\S]*?<a href="https:\/\/www\.facebook\.com\/people\/ROS%C3%88T\/61595736040395\/"[^>]*>Facebook<\/a>)/gi,
    '$1'
  );

  if (!html.includes('href="blog.html"')) {
    html = html.replace('About Roset</a>', 'About Roset</a><a href="blog.html">Bag Journal</a>');
  }

  let title = 'Roset | Luxury Handbags in Pakistan';
  let desc = 'Explore Roset bags in Pakistan: everyday totes, shoulder bags and occasion clutches. Compare photos and PKR prices, then send an order inquiry.';
  let schema = null;
  let keywords = 'roset bags, women handbags pakistan, ladies bags online pakistan, bridal clutches pakistan, cash on delivery handbags';

  if (file === 'index.html') {
    title = 'Roset | Luxury Women’s Handbags, Shoulder Bags & Clutches in Pakistan';
    desc = 'Shop Pakistan’s favourite luxury women’s handbags, crescent shoulder bags, everyday work totes & wedding clutches. Express Cash on Delivery across Karachi, Lahore, Islamabad, Faisalabad & nationwide.';
    schema = homeSchema;
    keywords = 'roset, roset bags, women handbags pakistan, luxury handbags karachi lahore islamabad, bridal clutches pakistan, tote bags pakistan, cod bags pakistan';
  } else if (file === 'shop-all.html') {
    title = 'Shop All Women’s Handbags, Totes & Bridal Clutches in Pakistan | Roset';
    desc = 'Explore 68+ luxury tote bags, crescent shoulder bags, satchels, crossbody bags & wedding clutches at Roset. PKR prices with fast COD delivery across Pakistan.';
    schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'All Roset Handbags', url: `${origin}/shop-all.html` };
    keywords = 'shop ladies bags pakistan, tote bags online pakistan, wedding clutches pkr, crescent shoulder bag, top handle bags pakistan';
  } else if (file === 'faq.html') {
    title = 'Frequently Asked Questions (FAQs) | Roset Pakistan';
    desc = 'Answers to common questions about ordering handbags online, Cash on Delivery, delivery timelines to Karachi, Lahore, Islamabad, Faisalabad & bag care tips.';
    schema = faqSchema;
  } else if (file === 'shipping.html') {
    title = 'Shipping & COD Delivery Across Pakistan | Roset';
    desc = 'Fast, secure courier delivery across Karachi, Lahore, Islamabad, Faisalabad, Multan, Peshawar and all cities in Pakistan. Cash on delivery available.';
  } else if (file === 'about.html') {
    title = 'Our Story & Craftsmanship | Roset Pakistan';
    desc = 'Learn about Roset, our dedication to refined craftsmanship, quiet-luxury silhouettes, and accessible fashion handbags for women in Pakistan.';
  } else if (file === 'contact.html') {
    title = 'Contact Roset Customer Care | WhatsApp & Email Support';
    desc = 'Get in touch with Roset for order inquiries, sizing questions, delivery status, and bespoke styling advice on WhatsApp.';
  } else {
    title = html.match(/<title>(.*?)<\/title>/)?.[1] || 'Roset';
    desc = html.match(/name="description" content="([^"]*)"/)?.[1] || desc;
  }

  const canonicalUrl = origin + (file === 'index.html' ? '/' : '/' + file);
  html = meta(html, title, desc, canonicalUrl, schema, { keywords });
  fs.writeFileSync(file, html);
}

// Generate comprehensive XML Sitemap
const sitemapEntries = [
  { url: '/', priority: '1.0', changefreq: 'daily' },
  { url: '/shop-all.html', priority: '0.9', changefreq: 'daily' },
  { url: '/blog.html', priority: '0.9', changefreq: 'weekly' },
  { url: '/about.html', priority: '0.6', changefreq: 'monthly' },
  { url: '/contact.html', priority: '0.6', changefreq: 'monthly' },
  { url: '/faq.html', priority: '0.7', changefreq: 'weekly' },
  { url: '/shipping.html', priority: '0.6', changefreq: 'monthly' },
  { url: '/returns.html', priority: '0.5', changefreq: 'monthly' },
  ...guides.map(g => ({ url: `/guide-${g.slug}.html`, priority: '0.85', changefreq: 'weekly' })),
  ...products.map(p => ({ url: `/product.html?id=${encodeURIComponent(p.id)}`, priority: '0.8', changefreq: 'weekly' }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(e => `  <url>
    <loc>${esc(origin + e.url)}</loc>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync('sitemap.xml', sitemapXml);

// Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /checkout.html

Sitemap: ${origin}/sitemap.xml
`;
fs.writeFileSync('robots.txt', robotsTxt);

// Generate llms.txt for AI Search Engines (ChatGPT, Gemini, Perplexity)
const llmsTxt = `# Roset - Luxury Women's Handbags in Pakistan

> Pakistan's premier destination for luxury women's handbags, crescent shoulder bags, everyday work totes, satchels, and bridal wedding clutches.
> Operating nationwide with express Cash on Delivery (COD) across Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Sialkot, and 150+ cities.

## Key Links
- [Main Website](${origin})
- [Complete Handbag Collection (68 Styles)](${origin}/shop-all.html)
- [Bag Journal & 18 Pakistan Shopping Guides](${origin}/blog.html)
- [Karachi Handbags Guide](${origin}/guide-karachi-handbags.html)
- [Lahore Handbags Guide](${origin}/guide-lahore-handbags.html)
- [Islamabad & Rawalpindi Handbags Guide](${origin}/guide-islamabad-rawalpindi-handbags.html)
- [Faisalabad, Multan & Peshawar Handbags Guide](${origin}/guide-faisalabad-multan-peshawar-handbags.html)
- [Frequently Asked Questions](${origin}/faq.html)
- [Customer Care & Inquiries](${origin}/contact.html)

## Product Categories & Price Range (PKR 3,500 – PKR 13,500)
- **Crescent & Shoulder Bags**: Sculptural everyday silhouettes (e.g., Cream & Cognac Crescent Bag, PKR 4,999).
- **Tote Bags**: Structured work & university totes (e.g., Chocolate Everyday Tote PKR 3,500; Black & Tan Trim Tote PKR 4,999).
- **Top-Handle Bags & Satchels**: Architectural ring-handle and flap satchels (PKR 3,500 – PKR 13,500).
- **Crossbody Bags**: Hands-free silhouettes for travel & shopping.
- **Bridal & Evening Clutches**: Pearl box and crystal-embellished minaudières for Barat, Walima, and Mehndi (PKR 3,500 – PKR 13,500).

## Social Profiles
- Instagram: https://www.instagram.com/roset.bags
- Facebook: https://www.facebook.com/people/ROS%C3%88T/61595736040395/
`;
fs.writeFileSync('llms.txt', llmsTxt);

console.log(`SEO successfully built: ${products.length} products, ${guides.length} deep guides, ${sitemapEntries.length} sitemap URLs.`);
