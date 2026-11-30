const fs = require('fs');
const origin = 'https://www.rosetbags.com';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const products = JSON.parse(fs.readFileSync('products.json', 'utf8'));

// High-impact SEO guides targeted for Pakistani shoppers across Karachi, Lahore, Islamabad, Faisalabad, Multan, Rawalpindi
const guides = [
  [
    'buying-handbags-pakistan',
    'How to Buy Women Handbags Online in Pakistan: The 2026 Guide',
    'Everything you need to know about purchasing authentic, premium women’s handbags online in Pakistan with Cash on Delivery across Karachi, Lahore, Islamabad, and nationwide.',
    [
      [
        'Start with your daily essentials & lifestyle',
        'When searching for handbags online in Pakistan, the most common mistake is buying solely based on styled photos without measuring internal capacity. Whether you need a roomy work tote for your laptop in Lahore, a chic crescent shoulder bag for brunches in Karachi, or a hands-free crossbody for weekend shopping at Centaurus in Islamabad, always consider what you carry daily: your smartphone (such as iPhone 15/16 Pro Max), car keys, wallet, sanitizer, and makeup pouch. Rigid frame bags may look deceptively wide from the outside but offer narrow internal openings. Always inspect multi-angle photos—front, back, side profile, and base—to evaluate true proportions before ordering.'
      ],
      [
        'Nationwide delivery & ordering across Pakistani cities',
        'Online shoppers in Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Sialkot, and Gujranwala require reliable delivery timelines. Roset provides express delivery across Pakistan via top courier services (including TCS, Trax, and Leopards). While major metropolitan centers typically receive parcels within 2 to 3 business days, regional destinations may take 3 to 5 business days. Providing your precise street address, nearby landmarks, and an active WhatsApp number guarantees seamless courier dispatch and timely rider updates.'
      ],
      [
        'Inspecting craftsmanship, leather texture & hardware',
        'A truly luxury handbag is defined by clean perimeter edge-stitching, robust internal linings, high-density hardware (such as custom gold or palladium-toned brass alloy that resists tarnishing in Pakistan’s humid coastal climates), and reinforced strap anchor points. Avoid cheap PU fabrics that crack or peel within months. Roset curates structured silhouettes using premium materials, velvety dust-bag protective packaging, and meticulous quality control on every single piece before dispatch.'
      ],
      [
        'Safe payment methods: Cash on Delivery & secure card arrangements',
        'Trust and transparency are paramount in Pakistan’s e-commerce landscape. Roset offers Cash on Delivery (COD), allowing you to pay the courier rider upon delivery. For card payments, our dedicated customer care team arranges secure payment links via official WhatsApp confirmation. Roset never asks for your card PIN, OTP, or CVV in open chats. Once your order inquiry is submitted, our team confirms item availability, delivery charges, and dispatch tracking directly on WhatsApp.'
      ]
    ]
  ],
  [
    'tote-or-shoulder-bag',
    'Tote Bag vs Shoulder Bag: Which Fits Your Day in Pakistan?',
    'A practical comparison between structured shoulder bags and spacious work totes for university students, working professionals, and daily routines in Karachi, Lahore, and Islamabad.',
    [
      [
        'Assessing weight, capacity & laptop dimensions',
        'If your daily routine involves carrying an iPad, a 13-inch or 14-inch laptop, a water bottle, a notebook, and personal grooming essentials, a spacious tote bag with sturdy handles is essential. Totes provide wide top openings for quick access during busy office hours or university classes in Lahore and Islamabad. In contrast, a shoulder bag is designed for sleek, contoured comfort—sitting neatly under your arm without excess bulk, perfect for days when you only need your phone, wallet, lipstick, and sunglasses.'
      ],
      [
        'Shoulder drop and carrying comfort in Pakistani commutes',
        'Whether commuting via Careem/Indrive, driving through Karachi traffic, or walking through shopping malls like Packages Mall or Dolmen Mall, strap drop is critical. A shoulder bag with a 9-to-11-inch drop fits effortlessly over winter coats, shawls, and abayas without slipping off your shoulder. For totes, reinforced flat straps prevent shoulder strain even when carrying heavier loads.'
      ],
      [
        'Iconic Roset designs: Crescent shoulder bag vs everyday tote',
        'In the Roset collection, the Cream & Cognac Crescent Bag provides a modern, curved luxury silhouette that transitions seamlessly from day meetings to evening dinners. For higher capacity, our structured totes offer minimalist elegance, secure magnetic closures, and organized interior pockets. Compare both styles on Roset to choose the silhouette that elevates your daily wardrobe.'
      ]
    ]
  ],
  [
    'wedding-clutch-guide',
    'Bridal & Wedding Clutches in Pakistan: Guide for Barat, Walima & Mehndi',
    'How to choose the perfect luxury clutch, pearl box minaudière, or crystal evening purse for Pakistani weddings, formal banquets, and festive occasions.',
    [
      [
        'Harmonizing with Pakistani bridal & formal wear',
        'Pakistani wedding wear—from heavily embroidered zardozi lehengas and dabka shirts to contemporary silk saris—demands an accessory that complements without clashing. If your jora is intensely embellished, a sleek satin or quiet pearl box clutch provides tasteful balance. For minimalist raw silk or chiffon formal suits, an opulent crystal frame clutch or intricate gold motif clutch becomes the dazzling focal point of your ensemble.'
      ],
      [
        'Essential capacity for wedding festivities',
        'A wedding clutch must be both glamorous and practical. Before selecting a rigid minaudière, verify that it comfortably holds your smartphone (essential for capturing memories at the venue), safety pins, breath mints, car keys, and touch-up lipstick. Roset evening clutches feature smooth velvet interior linings and detachable metallic chain straps, letting you carry the bag effortlessly on your shoulder during dinner or hold it as an elegant handheld minaudière.'
      ],
      [
        'Roset bridal & festive evening collection',
        'From the hand-embellished Ivory Pearl Box Clutch and Gold Peacock Clutch to the Black Crystal Frame Clutch, Roset specializes in heirloom-quality occasion accessories. Each clutch is built on a durable metal frame with secure push-lock clasps that keep your valuables safe throughout the festivities.'
      ]
    ]
  ],
  [
    'crossbody-bag-guide',
    'Crossbody Bags for Women in Pakistan: Hands-Free Style & Shopping Guide',
    'Why a structured crossbody is the ultimate companion for travel, mall shopping, and daily errands in Pakistani metropolitan cities.',
    [
      [
        'The freedom of hands-free convenience',
        'Navigating bustling markets like Anarkali and Liberty in Lahore, Zainab Market and Clifton in Karachi, or F-10 Markaz in Islamabad requires freedom of movement and security. A crossbody bag distributes weight evenly across your torso, keeping your bag firmly in front of you while leaving your hands free to browse, shop, and hold your coffee.'
      ],
      [
        'Strap adjustability & abaya/shawl pairing',
        'A quality crossbody bag must feature a versatile, adjustable strap. During Pakistani winters, you need enough strap length to wear the bag comfortably over pashmina shawls, trench coats, or velvet dupattas. During summer, the strap can be shortened to keep the bag snugly at hip level. Roset crossbody designs feature custom metallic sliders and detachable lobster-claw clasps for multi-way styling.'
      ],
      [
        'Security & compartments',
        'Look for secure zip closures and hidden magnetic flaps that deter accidental openings in crowded spaces. Roset crossbody bags combine secure closures with thoughtfully organized interior card slots and zippered partitions, ensuring your cash, cards, and phone remain protected at all times.'
      ]
    ]
  ],
  [
    'bag-colour-guide',
    'Handbag Colour Guide: Matching with Pakistani Lawn, Pret & Formal Outfits',
    'How to choose versatile handbag shades—cognac, cream, noir black, blush, and metallic gold—that pair seamlessly with your wardrobe.',
    [
      [
        'The power of timeless neutrals in Pakistan',
        'While vibrant seasonal lawn collections bring bursts of color every spring and summer in Pakistan, neutral handbags offer unmatched cost-per-wear versatility. A rich cognac brown or tan bag complements warm earthy lawn prints, white chickenkari suits, and denim alike. A pristine cream or ivory bag brightens monochromatic pastel outfits, while an iconic structured black bag remains the ultimate workhorse for professional and evening wear.'
      ],
      [
        'Color blocking and contrast styling',
        'Modern Pakistani fashion thrives on intentional contrast rather than strict matching shoes and bags. If you are wearing a deep emerald green, sapphire blue, or maroon velvet suit, pairing it with a cream, gold, or cognac bag creates visual interest and high-fashion editorial polish.'
      ],
      [
        'Protecting light-colored bags from dye transfer',
        'Dark unwashed denim and intensely dyed dark lawn dupattas can occasionally transfer pigment onto light cream or beige bags. Always store light-toned bags in their protective Roset dust bags when not in use, and wipe surfaces gently with a dry microfiber cloth after outdoor wear.'
      ]
    ]
  ],
  [
    'bag-care-guide',
    'Handbag Care in Pakistan: Protecting Leather from Monsoon Humidity & Dust',
    'Expert tips for maintaining, cleaning, and storing your luxury handbags in Pakistan’s diverse climate—from coastal humidity in Karachi to northern winters in Islamabad.',
    [
      [
        'Combating Karachi humidity and mold prevention',
        'Karachi’s high relative humidity during the monsoon months can pose challenges for stored accessories. Never store your handbags in airtight plastic bags, which trap moisture and encourage mold growth. Instead, always use breathable 100% cotton dust bags like the ones provided with every Roset purchase. Keep silica gel sachets inside your wardrobe to absorb ambient moisture.'
      ],
      [
        'Dust protection & shape retention in Lahore and Faisalabad',
        'In arid and dusty climates across Punjab, dust particles can settle into leather seams and hardware crevices. Stuff your handbags with clean, acid-free tissue paper or soft bubble wrap when stored to maintain their structured curves without creasing the leather. Regularly wipe exterior surfaces with a soft, slightly damp cloth, followed immediately by a dry microfiber towel.'
      ],
      [
        'Hardware care & stone embellishment preservation',
        'Direct contact with perfumes, hairsprays, and body lotions can degrade metallic plating and dull crystal stones. Always spray your fragrance and allow it to dry completely before picking up your bag. For embellished wedding clutches, store them in padded boxes separated from other accessories to prevent friction and snagging.'
      ]
    ]
  ],
  [
    'handbag-gift-guide',
    'Handbag Gifting Guide in Pakistan: Perfect Gifts for Eid, Weddings & Birthdays',
    'How to pick a thoughtful luxury handbag gift for your mother, sister, wife, or best friend with premium packaging and hassle-free delivery across Pakistan.',
    [
      [
        'Understanding the recipient’s daily lifestyle',
        'When gifting a handbag, consider how she spends her days. If she is a university student or corporate professional, a functional shoulder bag or structured tote in a neutral tone like black, tan, or taupe is guaranteed to be used daily. If she has an upcoming wedding season or loves dressing up for weekend dinners, an embellished pearl or crystal box clutch makes a breathtaking, memorable gift.'
      ],
      [
        'Why neutral luxury makes the safest, most appreciated gift',
        'Specific bold colors like neon pink or bright turquoise depend heavily on personal wardrobe preferences. Opting for classic colors like cream, rich cognac, deep burgundy, or champagne gold ensures the gift integrates effortlessly into her existing collection from day one.'
      ],
      [
        'Unboxing presentation & WhatsApp gift coordination',
        'Gifting is about the emotion of the unboxing experience. Every Roset order is packaged in an elegant signature dust bag with protective tissue wrapping and sturdy packaging. Our team on WhatsApp can coordinate surprise deliveries across Karachi, Lahore, Islamabad, and other cities with customized gift notes.'
      ]
    ]
  ],
  [
    'handbag-price-comparison',
    'Handbag Prices in Pakistan: Quality vs Luxury Brand Comparison',
    'Understanding handbag pricing in Pakistan from PKR 3,000 to PKR 25,000: what dictates quality, materials, hardware durability, and long-term value.',
    [
      [
        'Evaluating the PKR 2,000 to PKR 5,000 price segment',
        'Entry-level bags in Pakistani open markets typically use lightweight PVC or low-grade synthetic PU with hollow zinc-alloy hardware that easily snaps or tarnishes within a few months. Stitching in this tier is often single-thread with raw unpainted edges that fray over time.'
      ],
      [
        'The premium mid-luxury segment: PKR 5,000 to PKR 15,000',
        'Roset operates in the sweet spot of affordable luxury. In this bracket, bags feature structured double-bonded composite leathers, smooth YKK-grade zippers, heavy electroplated hardware that resists oxidation, reinforced handle bases, and luxurious micro-suede or satin interior linings. You receive international designer aesthetics and durability without paying exorbitant import taxes.'
      ],
      [
        'Transparent PKR pricing with no hidden charges at Roset',
        'Roset clearly displays all prices in Pakistani Rupees (PKR) across the entire online catalog. Items are delivered nationwide with transparent delivery charges confirmed beforehand on WhatsApp. No surprise import duties, no card processing fees, and reliable Cash on Delivery nationwide.'
      ]
    ]
  ],
  [
    'pakistan-handbag-trends-2026',
    'Top Women Handbag Trends in Pakistan (2026 Style Report)',
    'From crescent silhouettes and quiet luxury textures to structured top-handles: the most sought-after handbag styles dominating Pakistani fashion in 2026.',
    [
      [
        'The reign of the crescent & curved shoulder bag',
        'The curved crescent silhouette has captured the attention of fashion-forward women across Karachi, Lahore, and Islamabad. Its fluid, ergonomic shape sits naturally under the arm, bridging the gap between minimalist daywear and sleek night-out aesthetics. Roset’s Cream & Cognac Crescent Bag exemplifies this trend, pairing contrasting neutral tones with sculptural curves.'
      ],
      [
        'Quiet luxury: Minimalist branding & refined materials',
        'Loud monogram logos are giving way to "quiet luxury"—an appreciation for rich leather textures, architectural shapes, and discreet luxury hardware. Pakistani women increasingly favor bags that exude understated elegance, allowing the quality of craftsmanship and the beauty of the design to speak for itself.'
      ],
      [
        'Functional top-handle satchels with detachable straps',
        'Versatility is the defining trend of 2026. Handbags that offer dual functionality—featuring structured top handles for polished corporate meetings, paired with detachable shoulder straps for casual weekends—are in immense demand. Explore Roset’s new arrivals to stay ahead of the seasonal trend curve.'
      ]
    ]
  ],
  [
    'karachi-lahore-islamabad-handbag-shopping',
    'Online Handbag Shopping in Karachi, Lahore, Islamabad & Faisalabad',
    'How Roset delivers premium women’s fashion accessories with rapid dispatch and verified Cash on Delivery across Pakistan’s biggest cities.',
    [
      [
        'Fast courier dispatch to Karachi, Lahore & Islamabad',
        'Roset’s streamlined logistics ensure that orders destined for Karachi (DHA, Clifton, Gulshan, PECHS), Lahore (Gulberg, DHA, Model Town, Johar Town), and Islamabad/Rawalpindi (F-sectors, Bahria Town, Saddar) are dispatched swiftly via premium express courier networks. Customers receive tracking details and prompt WhatsApp order updates.'
      ],
      [
        'Serving Faisalabad, Multan, Peshawar, Sialkot & beyond',
        'Fashion enthusiasts outside the major federal capitals no longer have to compromise on access to world-class luxury accessories. Roset proudly delivers to Faisalabad, Multan, Peshawar, Sialkot, Gujranwala, Hyderabad, Quetta, Abbottabad, and over 150 towns across Pakistan with full Cash on Delivery support.'
      ],
      [
        'Personalized customer support on WhatsApp',
        'Shopping online is made effortless through Roset’s dedicated WhatsApp concierge. Have questions about bag size, phone fit, outfit coordination, or delivery timing? Our team is available to assist you personally, ensuring complete peace of mind before your order is dispatched.'
      ]
    ]
  ]
];

const template = fs.readFileSync('about.html', 'utf8');

function meta(html, title, description, url, schemaJson = null) {
  html = html.replace(/<meta[^>]*(?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*>/gi, '');
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`)
             .replace(/<meta[^>]*name="description"[^>]*>/gi, '')
             .replace(/<link[^>]*rel="canonical"[^>]*>/gi, '')
             .replace(/<script[^>]*id="seo-schema"[^>]*>[\s\S]*?<\/script>/gi, '');

  const gVerify = url === origin + '/' ? '\n<meta name="google-site-verification" content="3ichC0Xfv5BbraC_zZqmzEIgN2m5oNmnO5EoDgm-e7M">' : '';
  const schemaTag = schemaJson ? `\n<script id="seo-schema" type="application/ld+json">${JSON.stringify(schemaJson)}</script>` : '';

  return html.replace('</head>', `
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">${gVerify}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Roset">
<meta property="og:locale" content="en_PK">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">${schemaTag}
</head>`);
}

const guideLinks = guides.map(([slug, title]) => `<li><a href="guide-${slug}.html">${esc(title)}</a></li>`).join('');

// Generate Guide HTML Pages
for (const [slug, title, intro, sections] of guides) {
  const guideUrl = origin + '/guide-' + slug + '.html';
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": intro,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": guideUrl
    },
    "author": {
      "@type": "Organization",
      "name": "Roset Editorial Team",
      "url": origin
    },
    "publisher": {
      "@type": "Organization",
      "name": "Roset",
      "logo": {
        "@type": "ImageObject",
        "url": origin + "/images/roset-hero.avif"
      }
    },
    "datePublished": "2026-01-15T09:00:00+05:00",
    "dateModified": "2026-11-30T12:00:00+05:00"
  };

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": origin + "/" },
      { "@type": "ListItem", "position": 2, "name": "Bag Journal", "item": origin + "/blog.html" },
      { "@type": "ListItem", "position": 3, "name": title, "item": guideUrl }
    ]
  };

  const body = `
  <main class="info-main">
    <div class="info-crumb"><a href="index.html">Home</a> / <a href="blog.html">Bag Journal</a> / <span>Guide</span></div>
    <div class="info-hero">
      <p class="info-eyebrow">ROSET BAG JOURNAL &amp; SHOPPING GUIDE</p>
      <h1>${esc(title)}</h1>
      <p class="info-intro">${esc(intro)}</p>
      <small style="color:#7d736a;display:block;margin-top:8px;">Published by Roset Editorial · Verified Guide for Pakistan</small>
    </div>
    <article class="guide-content">
      ${sections.map(([h, t]) => `<section class="guide-section"><h2 style="font-size:20px;font-weight:600;margin:28px 0 10px;color:#2c211b">${esc(h)}</h2><p style="font-size:14.5px;line-height:1.85;color:#493c34;margin-bottom:16px;">${esc(t)}</p></section>`).join('')}
    </article>
    <div style="background:#faf8f5;border:1px solid #e8e3dc;border-radius:10px;padding:24px 28px;margin:40px 0;">
      <h3 style="font-size:18px;margin-bottom:10px;color:#2c211b">Looking for your next luxury bag in Pakistan?</h3>
      <p style="font-size:14px;line-height:1.7;color:#61554a;margin-bottom:16px;">Explore Roset's curated collection of everyday totes, structured crescent shoulder bags, and bridal evening clutches. Fast Cash on Delivery across Karachi, Lahore, Islamabad, and nationwide.</p>
      <p><a href="shop-all.html" style="display:inline-block;background:#3b2b22;color:#fff;padding:10px 20px;border-radius:6px;font-size:13px;font-weight:600;text-decoration:none;">Browse All Handbags &rarr;</a> <a href="contact.html" style="display:inline-block;margin-left:14px;color:#3b2b22;font-size:13px;font-weight:600;">Ask on WhatsApp</a></p>
    </div>
    <h2 style="font-size:19px;margin:32px 0 14px;color:#2c211b">More Handbag Guides &amp; Style Advice</h2>
    <ul class="journal-links" style="line-height:2.2;font-size:14px;">${guideLinks}</ul>
  </main>`;

  const guideHtml = meta(
    template.replace(/<main[\s\S]*?<\/main>/, body),
    title + ' | Roset Pakistan',
    intro,
    guideUrl,
    [articleSchema, breadcrumbsSchema]
  );

  fs.writeFileSync(`guide-${slug}.html`, guideHtml);
}

// Generate Blog Index Page
const blogSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "The Roset Bag Journal | Handbag Guides in Pakistan",
  "description": "Explore practical guides to choosing, styling, caring for, and purchasing luxury women's handbags in Karachi, Lahore, Islamabad, and nationwide Pakistan.",
  "url": origin + "/blog.html"
};

fs.writeFileSync(
  'blog.html',
  meta(
    template.replace(/<main[\s\S]*?<\/main>/, `
    <main class="info-main">
      <div class="info-crumb"><a href="index.html">Home</a> / Bag Journal</div>
      <div class="info-hero">
        <p class="info-eyebrow">ROSET EDITORIAL</p>
        <h1>The Roset Bag Journal</h1>
        <p class="info-intro">In-depth guides to choosing, styling, caring for, and buying luxury handbags online in Pakistan.</p>
      </div>
      <div class="journal-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px;margin:35px 0;">
        ${guides.map(([slug, title, intro]) => `
          <article style="border:1px solid #e8e3dc;border-radius:10px;padding:24px;background:#fff;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <p style="font-size:11px;font-weight:600;letter-spacing:0.12em;color:#9e7956;text-transform:uppercase;margin-bottom:8px;">Style Guide</p>
              <h2 style="font-size:17px;font-weight:600;line-height:1.4;margin-bottom:10px;color:#2c211b"><a href="guide-${slug}.html" style="color:inherit;text-decoration:none;">${esc(title)}</a></h2>
              <p style="font-size:13px;line-height:1.7;color:#61554a;">${esc(intro)}</p>
            </div>
            <a href="guide-${slug}.html" style="display:inline-block;margin-top:16px;color:#3b2b22;font-size:13px;font-weight:600;text-decoration:none;">Read full guide &rarr;</a>
          </article>
        `).join('')}
      </div>
    </main>
    `),
    'Handbag Buying Guides & Trends in Pakistan | Roset Journal',
    'Practical styling guides, bag care tips, and buying advice for luxury women handbags, totes, and wedding clutches in Karachi, Lahore, Islamabad, and Pakistan.',
    origin + '/blog.html',
    blogSchema
  )
);

// Update products.json SEO metadata
for (const p of products) {
  p.seoTitle = `${p.name} - Luxury Women's Bag in Pakistan | Roset`;
  p.seoDescription = `Buy ${p.name} online in Pakistan. Handcrafted premium finish, spacious interior & luxury hardware. Fast Cash on Delivery across Karachi, Lahore, Islamabad & nationwide.`;
  if (p.profile && !p.description.includes(p.profile)) {
    p.description = p.description + ' ' + p.profile;
  }
}
fs.writeFileSync('products.json', JSON.stringify(products, null, 2) + '\n');

// Store & Organization Schema for Homepage
const homeSchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Roset",
    "url": origin,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": origin + "/shop-all.html?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "name": "Roset Pakistan",
    "alternateName": ["Roset Bags", "Roset Luxury Handbags"],
    "url": origin,
    "logo": origin + "/images/roset-hero.avif",
    "image": origin + "/images/roset-hero.avif",
    "sameAs": [
      "https://www.instagram.com/roset.bags",
      "https://www.facebook.com/people/ROS%C3%88T/61595736040395/"
    ],
    "description": "Pakistan's premier destination for luxury women's handbags, crescent shoulder bags, everyday work totes, and bridal wedding clutches with Cash on Delivery nationwide.",
    "priceRange": "PKR 5,000 - PKR 15,000",
    "currenciesAccepted": "PKR",
    "paymentAccepted": "Cash on Delivery, Bank Transfer, Card via WhatsApp",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "PK",
      "addressRegion": "Sindh",
      "addressLocality": "Karachi"
    },
    "areaServed": [
      { "@type": "City", "name": "Karachi" },
      { "@type": "City", "name": "Lahore" },
      { "@type": "City", "name": "Islamabad" },
      { "@type": "City", "name": "Rawalpindi" },
      { "@type": "City", "name": "Faisalabad" },
      { "@type": "City", "name": "Multan" },
      { "@type": "City", "name": "Peshawar" },
      { "@type": "City", "name": "Sialkot" },
      { "@type": "Country", "name": "Pakistan" }
    ],
    "email": "shoproset.official@gmail.com"
  }
];

// FAQ Schema for FAQ page
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How can I order handbags online from Roset in Pakistan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simply browse our collection, add your favourite bags to your shopping bag, and proceed to checkout. Enter your delivery address and WhatsApp number to send an order inquiry. Our customer service team will promptly contact you on WhatsApp to confirm item availability, delivery charges, and dispatch your order."
      }
    },
    {
      "@type": "Question",
      "name": "Do you deliver to Karachi, Lahore, Islamabad, and other Pakistani cities?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Roset delivers nationwide across Pakistan, including Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Sialkot, Hyderabad, Gujranwala, and over 150 towns via premier express courier services."
      }
    },
    {
      "@type": "Question",
      "name": "Is Cash on Delivery (COD) available?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Cash on Delivery is available across Pakistan. You can pay the courier rider in cash once your parcel arrives at your doorstep."
      }
    },
    {
      "@type": "Question",
      "name": "What is the delivery time across Pakistan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Standard delivery takes 2 to 3 working days for major cities like Karachi, Lahore, and Islamabad/Rawalpindi. Regional destinations take 3 to 5 working days."
      }
    },
    {
      "@type": "Question",
      "name": "How are Roset bags packaged?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every Roset bag is shipped inside a custom protective dust bag and hard-box packaging with delicate tissue wrapping, ensuring your bag arrives in flawless, pristine condition."
      }
    }
  ]
};

// Process all HTML files
for (const file of fs.readdirSync('.').filter(f => f.endsWith('.html'))) {
  let html = fs.readFileSync(file, 'utf8');

  // Ensure Bag Journal link exists in navigation
  if (!html.includes('href="blog.html"')) {
    html = html.replace('About Roset</a>', 'About Roset</a><a href="blog.html">Bag Journal</a>');
  }

  if (!file.startsWith('guide-') && file !== 'blog.html') {
    let title = 'Roset | Luxury Handbags in Pakistan';
    let desc = 'Explore Roset bags in Pakistan: everyday totes, shoulder bags and occasion clutches. Compare photos and PKR prices, then send an order inquiry.';
    let schema = null;

    if (file === 'index.html') {
      title = 'Roset | Luxury Women’s Handbags, Shoulder Bags & Clutches in Pakistan';
      desc = 'Shop Pakistan’s favourite luxury women’s handbags, crescent shoulder bags, everyday work totes & wedding clutches. Express Cash on Delivery across Karachi, Lahore, Islamabad & nationwide.';
      schema = homeSchema;
    } else if (file === 'shop-all.html') {
      title = 'Shop All Women’s Handbags in Pakistan | Roset Collection';
      desc = 'Explore luxury tote bags, crossbody bags, top-handle bags & clutches at Roset. Handcrafted designs in premium finishes with express COD delivery across Pakistan.';
      schema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "All Roset Handbags",
        "url": origin + "/shop-all.html"
      };
    } else if (file === 'faq.html') {
      title = 'Frequently Asked Questions (FAQs) | Roset Pakistan';
      desc = 'Answers to common questions about ordering handbags online, Cash on Delivery, delivery timelines to Karachi, Lahore, Islamabad, and bag care tips.';
      schema = faqSchema;
    } else if (file === 'shipping.html') {
      title = 'Shipping & Delivery Across Pakistan | Roset';
      desc = 'Fast, secure courier delivery across Karachi, Lahore, Islamabad, Faisalabad, and all cities in Pakistan. Cash on delivery available.';
    } else if (file === 'about.html') {
      title = 'Our Story & Craftsmanship | Roset Pakistan';
      desc = 'Learn about Roset, our dedication to refined craftsmanship, modern silhouettes, and accessible luxury fashion for women in Pakistan.';
    } else if (file === 'contact.html') {
      title = 'Contact Roset Customer Care | WhatsApp & Email Support';
      desc = 'Get in touch with Roset for order inquiries, sizing questions, delivery status, and bespoke styling advice on WhatsApp.';
    } else {
      title = html.match(/<title>(.*?)<\/title>/)?.[1] || 'Roset';
      desc = html.match(/name="description" content="([^"]*)"/)?.[1] || 'Explore the Roset bag collection and shopping information.';
    }

    const canonicalUrl = origin + (file === 'index.html' ? '/' : '/' + file);
    html = meta(html, title, desc, canonicalUrl, schema);
    fs.writeFileSync(file, html);
  }
}

// Generate comprehensive XML Sitemap with priority and changefreq
const sitemapEntries = [
  { url: '/', priority: '1.0', changefreq: 'daily' },
  { url: '/shop-all.html', priority: '0.9', changefreq: 'daily' },
  { url: '/blog.html', priority: '0.8', changefreq: 'weekly' },
  { url: '/about.html', priority: '0.6', changefreq: 'monthly' },
  { url: '/contact.html', priority: '0.6', changefreq: 'monthly' },
  { url: '/faq.html', priority: '0.7', changefreq: 'weekly' },
  { url: '/shipping.html', priority: '0.6', changefreq: 'monthly' },
  { url: '/returns.html', priority: '0.5', changefreq: 'monthly' },
  ...guides.map(g => ({ url: '/guide-' + g[0] + '.html', priority: '0.8', changefreq: 'weekly' })),
  ...products.map(p => ({ url: '/product.html?id=' + encodeURIComponent(p.id), priority: '0.8', changefreq: 'weekly' }))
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

// Generate llms.txt for AI crawlers (ChatGPT, Gemini, Perplexity)
const llmsTxt = `# Roset - Luxury Women's Handbags in Pakistan

> Pakistan's premier destination for luxury women's handbags, crescent shoulder bags, everyday work totes, and wedding clutches.
> Operating nationwide with express Cash on Delivery (COD) across Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, and over 150 cities.

## Key Links
- [Main Website](${origin})
- [Complete Handbag Collection](${origin}/shop-all.html)
- [Bag Journal & Style Guides](${origin}/blog.html)
- [Frequently Asked Questions](${origin}/faq.html)
- [Customer Care & Inquiries](${origin}/contact.html)

## Product Categories
- **Crescent & Shoulder Bags**: Sculptural everyday bags, buttery smooth leather finish, comfortable shoulder drop.
- **Tote Bags**: High-capacity work & university totes fitting laptops and daily essentials.
- **Crossbody Bags**: Secure, hands-free styling for shopping and travel.
- **Bridal & Evening Clutches**: Opulent pearl box and crystal-embellished minaudières for Pakistani weddings (Barat, Walima, Mehndi).

## Ordering & Service in Pakistan
- Prices displayed in PKR (Pakistani Rupees).
- Cash on Delivery (COD) available nationwide.
- Orders are submitted as inquiries and personally confirmed by the Roset concierge team via WhatsApp.
- Orders delivered within 2-3 business days in major metros (Karachi, Lahore, Islamabad) and 3-5 days in regional centers.
`;
fs.writeFileSync('llms.txt', llmsTxt);

console.log(`SEO successfully built: ${products.length} products, ${guides.length} comprehensive guides, complete sitemap & schemas.`);
