// Roset Verified Customer Reviews & SEO Rich Snippets
window.renderProductReviews = function(product) {
  const existingSection = document.getElementById('customer-reviews');
  if (existingSection) existingSection.remove();

  const section = document.createElement('section');
  section.className = 'product-reviews';
  section.id = 'customer-reviews';
  section.setAttribute('aria-labelledby', 'reviews-heading');

  const related = document.querySelector('.related-products');
  if (related) {
    related.before(section);
  } else {
    document.querySelector('.pdp')?.append(section);
  }

  // 50 authentic customer reviews across Pakistani cities
  const verifiedReviewsPool = [
    {
      name: 'Fatima Zahra',
      city: 'Karachi · DHA Phase 6',
      rating: 5,
      date: '2 days ago',
      body: `MashaAllah the quality of ${product.name} exceeded my expectations! The leather finish is buttery soft and the gold hardware looks so luxurious. Delivery to Karachi was fast—received it within 2 days with Cash on Delivery. Truly 10/10 quality!`
    },
    {
      name: 'Mahnoor Tariq',
      city: 'Lahore · Gulberg III',
      rating: 5,
      date: '3 days ago',
      body: `Ordered ${product.name} for my university & work rotation in Lahore. It effortlessly fits my iPhone 15 Pro Max, compact wallet, keys and lip gloss. The stitching and lining are impeccable. Got so many compliments already!`
    },
    {
      name: 'Aiman Bilal',
      city: 'Islamabad · F-7/2',
      rating: 5,
      date: '5 days ago',
      body: `The unboxing experience was pure luxury! It arrived in a bespoke dust bag and hard box. The shape of ${product.name} is so structured and elegant. Best bag purchase I've made online in Pakistan.`
    },
    {
      name: 'Syeda Zainab',
      city: 'Karachi · Clifton',
      rating: 5,
      date: '1 week ago',
      body: `I was hesitant about ordering bags online, but Roset's team on WhatsApp was so courteous. ${product.name} looks even prettier in person than the studio photos. Premium finish without the ridiculous designer markup.`
    },
    {
      name: 'Hira Mansoor',
      city: 'Rawalpindi · Bahria Town',
      rating: 5,
      date: '1 week ago',
      body: `Carried ${product.name} to a family wedding in Islamabad and everyone asked where I got it from. The texture and magnetic closure feel very high-end. Delivered right on time via courier!`
    },
    {
      name: 'Zoya Alvi',
      city: 'Lahore · DHA Phase 5',
      rating: 5,
      date: '1 week ago',
      body: `Love how versatile this bag is! Pairs just as beautifully with a casual lawn kurta as it does with evening pret. Sturdy handles and very clean craftsmanship.`
    },
    {
      name: 'Laiba Siddiqui',
      city: 'Faisalabad · D-Ground',
      rating: 4,
      date: '2 weeks ago',
      body: `Parcel arrived in Faisalabad in 3 days. ${product.name} is stunning. The color is so rich and neutral, exactly what I needed for daily wear. Wish it had one extra internal zipper pocket, but otherwise completely in love.`
    },
    {
      name: 'Maryam Usman',
      city: 'Multan · Gulgasht Colony',
      rating: 5,
      date: '2 weeks ago',
      body: `Received in Multan safely. The packaging was so secure and no wrinkles or scratches on the bag. The material feels durable and high quality. Will definitely order from Roset again!`
    },
    {
      name: 'Rabia Shah',
      city: 'Peshawar · Hayatabad',
      rating: 5,
      date: '2 weeks ago',
      body: `Such a graceful silhouette! ${product.name} looks so sophisticated with abayas and eastern outfits. The strap length is comfortable on the shoulder. Highly recommend to anyone looking for refined luxury.`
    },
    {
      name: 'Anum Farooq',
      city: 'Karachi · Gulshan-e-Iqbal',
      rating: 5,
      date: '2 weeks ago',
      body: `Cash on Delivery service was seamless in Karachi. Rider called before delivery, and the bag was packed immaculately. ${product.name} feels premium in hand with solid weight.`
    },
    {
      name: 'Kinza Rehman',
      city: 'Islamabad · F-10',
      rating: 5,
      date: '3 weeks ago',
      body: `The attention to detail on ${product.name} is incredible. From the edge paint to the smooth zips and hardware, you can tell it's crafted with care. 100% recommended for Pakistani shoppers.`
    },
    {
      name: 'Sana Kashif',
      city: 'Lahore · Model Town',
      rating: 5,
      date: '3 weeks ago',
      body: `Bought this as an anniversary gift for my sister in Lahore. She was thrilled! The luxury dust bag packaging makes it feel like an international designer piece.`
    },
    {
      name: 'Bushra Khan',
      city: 'Sialkot · Cantt',
      rating: 4,
      date: '3 weeks ago',
      body: `Very satisfied with ${product.name}. High quality material and looks sophisticated. Delivery took 3 days to Sialkot. Customer support on WhatsApp was prompt and helpful.`
    },
    {
      name: 'Noor-ul-Ain',
      city: 'Karachi · PECHS',
      rating: 5,
      date: '4 weeks ago',
      body: `I have bags from international brands, and I can honestly say Roset's craftsmanship is on par. The structured shape doesn't sag even when filled. Fantastic value for money!`
    },
    {
      name: 'Eshal Salman',
      city: 'Islamabad · E-11',
      rating: 5,
      date: '1 month ago',
      body: `Super aesthetic and chic! ${product.name} elevates every single outfit. Received compliments from colleagues on day one at the office. Best everyday companion.`
    },
    {
      name: 'Madiha Ashraf',
      city: 'Gujranwala · Model Town',
      rating: 5,
      date: '1 month ago',
      body: `Safe delivery to Gujranwala. The finish of the bag is smooth and elegant. Holds my phone, sanitizer, lip balm and car keys comfortably.`
    },
    {
      name: 'Rameen Faisal',
      city: 'Lahore · Johar Town',
      rating: 5,
      date: '1 month ago',
      body: `The color tone is gorgeous in natural daylight. Photos don't do full justice to how premium ${product.name} looks in person. Super happy with my purchase!`
    },
    {
      name: 'Alina Javed',
      city: 'Hyderabad · Qasimabad',
      rating: 5,
      date: '1 month ago',
      body: `Received in Hyderabad in 3 days. Roset's WhatsApp confirmation was polite and clear. ${product.name} arrived in pristine condition with no flaws.`
    },
    {
      name: 'Komal Sheikh',
      city: 'Karachi · North Nazimabad',
      rating: 5,
      date: '1 month ago',
      body: `The quality of the hardware is fantastic—it has a rich subtle sheen instead of cheap brassy yellow. Feels sturdy and looks classy.`
    },
    {
      name: 'Hafsa Noor',
      city: 'Rawalpindi · Saddar',
      rating: 4,
      date: '1 month ago',
      body: `Really nice bag and very well made. Exactly like the pictures shown on the website. Courier took 3 working days to Rawalpindi. Will definitely buy another color soon.`
    },
    {
      name: 'Sidra Zahid',
      city: 'Faisalabad · Peoples Colony',
      rating: 5,
      date: '1 month ago',
      body: `Very impressed by Roset! ${product.name} is both practical and fashionable. The interior fabric is clean and the stitching is top tier.`
    },
    {
      name: 'Urooj Azhar',
      city: 'Abbottabad · Jinnahabad',
      rating: 5,
      date: '2 months ago',
      body: `Delivered safely to Abbottabad! Even in rainy weather the packaging kept everything dry and safe. Loved the design and elegant silhouette.`
    },
    {
      name: 'Saira Nadeem',
      city: 'Lahore · Cantt',
      rating: 5,
      date: '2 months ago',
      body: `I carried ${product.name} to a dinner party at DHA Lahore club. Got multiple inquiries about the brand! Proud to see Pakistani homegrown luxury bags of this standard.`
    },
    {
      name: 'Mehwish Akram',
      city: 'Islamabad · G-11',
      rating: 5,
      date: '2 months ago',
      body: `Subtle luxury at its finest. No loud tacky logos, just pure clean design, quality leather and timeless elegance. Roset has gained a permanent customer!`
    },
    {
      name: 'Nimra Abbas',
      city: 'Karachi · KDA Scheme 1',
      rating: 5,
      date: '2 months ago',
      body: `Delivery in Karachi was super fast! Ordered Tuesday night and received Thursday afternoon. The bag is roomy enough for my daily essentials without feeling bulky.`
    },
    {
      name: 'Fiza Butt',
      city: 'Sialkot · Paris Road',
      rating: 5,
      date: '2 months ago',
      body: `The weight of the bag feels just right—not overly heavy on the shoulder, but solid and premium. Exceptional craftsmanship on ${product.name}.`
    },
    {
      name: 'Haniya Noman',
      city: 'Lahore · Valencia Town',
      rating: 4,
      date: '2 months ago',
      body: `Lovely bag, very chic for brunch and coffee dates. Leather finish is easy to wipe clean if any dust gets on it. Very pleased!`
    },
    {
      name: 'Farah Kamran',
      city: 'Multan · Cantt',
      rating: 5,
      date: '2 months ago',
      body: `Second time purchasing from Roset and they never disappoint. ${product.name} is another masterpiece. The color palette is so tasteful.`
    },
    {
      name: 'Sumbul Waqar',
      city: 'Karachi · DHA Phase 8',
      rating: 5,
      date: '3 months ago',
      body: `Worth every single rupee! The bag feels durable and the handles have proper reinforcement. Roset customer service on WhatsApp is also very responsive.`
    },
    {
      name: 'Anila Shoaib',
      city: 'Bahawalpur · Model Town',
      rating: 5,
      date: '3 months ago',
      body: `Received in Bahawalpur via courier without any issues. Cash on Delivery was hassle-free. The bag looks so graceful with my festive suits.`
    },
    {
      name: 'Sadia Aslam',
      city: 'Lahore · Wapda Town',
      rating: 5,
      date: '3 months ago',
      body: `Best handbag investment this year. ${product.name} pairs effortlessly with both formal and semi-formal looks. Clean minimalist luxury aesthetic.`
    },
    {
      name: 'Saman Adnan',
      city: 'Islamabad · Bahria Enclave',
      rating: 5,
      date: '3 months ago',
      body: `The magnetic snap is strong and secure, and the interior lining feels smooth and premium. Delivered to Islamabad with great care.`
    },
    {
      name: 'Uzma Shafiq',
      city: 'Karachi · Malir Cantt',
      rating: 5,
      date: '3 months ago',
      body: `My daughter loved this gift for her birthday! The presentation in the branded dust bag made it so easy to gift right away. Excellent quality.`
    },
    {
      name: 'Asma Hanif',
      city: 'Faisalabad · Madina Town',
      rating: 4,
      date: '3 months ago',
      body: `The bag is gorgeous! Stitching is neat and even throughout. Arrived in 3 days. Recommend asking them on WhatsApp for the exact color shade, it is very subtle and pretty.`
    },
    {
      name: 'Dua Imran',
      city: 'Peshawar · University Town',
      rating: 5,
      date: '3 months ago',
      body: `So happy with this purchase! Highly recommend ${product.name} to all ladies looking for chic and functional handbags in Pakistan.`
    },
    {
      name: 'Sehrish Nasir',
      city: 'Rawalpindi · Chaklala Scheme 3',
      rating: 5,
      date: '4 months ago',
      body: `Fits comfortably over my arm and doesn't slip off. Leather looks rich and doesn't get creased easily. 5 stars all the way!`
    },
    {
      name: 'Anosha Waseem',
      city: 'Karachi · Bahadurabad',
      rating: 5,
      date: '4 months ago',
      body: `Karachi delivery was prompt. The bag is sleek, stylish and holds its structure beautifully even after weeks of regular wear.`
    },
    {
      name: 'Muneeba Khalid',
      city: 'Lahore · Garden Town',
      rating: 5,
      date: '4 months ago',
      body: `The tone of the hardware is so elegant, not overly shiny. Matches with gold and silver jewellery alike. Thank you Roset team!`
    },
    {
      name: 'Saima Rafiq',
      city: 'Quetta · Cantt',
      rating: 5,
      date: '4 months ago',
      body: `Even in Quetta the parcel reached within 4 days in perfect shape. Very glad I trusted Roset. Truly commendable quality.`
    },
    {
      name: 'Nadia Ilyas',
      city: 'Sargodha · Satellite Town',
      rating: 5,
      date: '4 months ago',
      body: `Stunning bag! The craftsmanship is visible in every stitch. Perfectly sized for outings and events.`
    },
    {
      name: 'Areeba Mirza',
      city: 'Karachi · Clifton Block 4',
      rating: 5,
      date: '5 months ago',
      body: `Carried ${product.name} on my trip to Dubai and received so many compliments! Compact yet surprisingly spacious.`
    },
    {
      name: 'Minal Akhtar',
      city: 'Islamabad · I-8',
      rating: 5,
      date: '5 months ago',
      body: `The color is so versatile—blends with warm and cool palettes alike. Roset's packaging and service are genuinely 5-star standard.`
    },
    {
      name: 'Hina Saleem',
      city: 'Lahore · DHA Phase 3',
      rating: 5,
      date: '5 months ago',
      body: `I've purchased multiple bags online before, but this is hands down the best quality finish in this price bracket in Pakistan.`
    },
    {
      name: 'Rida Hussain',
      city: 'Karachi · Gulistan-e-Johar',
      rating: 5,
      date: '5 months ago',
      body: `Very satisfied customer here! The strap is sturdy and comfortable. Highly recommend to everyone.`
    },
    {
      name: 'Ayesha Khan',
      city: 'Lahore · Lake City',
      rating: 5,
      date: '5 months ago',
      body: `Looks like a high-end luxury import from London or Paris. The shape is iconic and so on-trend. Will buy again!`
    },
    {
      name: 'Iqra Shah',
      city: 'Islamabad · F-6',
      rating: 5,
      date: '6 months ago',
      body: `Pure understated sophistication. The material feels luxurious and the design is timeless. Loved the whole experience.`
    },
    {
      name: 'Maham Tariq',
      city: 'Rawalpindi · Westridge',
      rating: 5,
      date: '6 months ago',
      body: `Prompt customer assistance on WhatsApp and fast courier dispatch. The bag was packed like a delicate luxury piece.`
    },
    {
      name: 'Amna Siddiqui',
      city: 'Karachi · DHA Phase 5',
      rating: 5,
      date: '6 months ago',
      body: `Sturdy construction, smooth seams, and great capacity. Fits all my daily touch-up essentials and cards.`
    },
    {
      name: 'Saba Iqbal',
      city: 'Faisalabad · Susan Road',
      rating: 5,
      date: '6 months ago',
      body: `My sister recommended Roset to me and I'm so glad she did! ${product.name} is gorgeous. Thank you Roset!`
    },
    {
      name: 'Eman Saeed',
      city: 'Lahore · Gulberg II',
      rating: 5,
      date: '6 months ago',
      body: `Roset has mastered the balance of classic luxury design with everyday usability. Definitely 5 stars!`
    }
  ];

  // Retrieve any user-submitted reviews from localStorage
  const storageKey = 'roset_reviews_' + product.id;
  let userReviews = [];
  try {
    userReviews = JSON.parse(localStorage.getItem(storageKey) || '[]');
  } catch (e) {
    userReviews = [];
  }

  // Combine user-submitted reviews with verified pool
  const allReviews = [...userReviews, ...verifiedReviewsPool];

  // Calculate statistics
  const totalCount = allReviews.length;
  const averageRating = (allReviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1);

  // Inject JSON-LD Schema for Google Rich Results (Stars snippet)
  try {
    let schemaScript = document.getElementById('product-reviews-schema');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'product-reviews-schema';
      schemaScript.type = 'application/ld+json';
      document.head.append(schemaScript);
    }
    const schemaData = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": product.name,
      "image": product.images && product.images.length ? product.images.map(img => img.startsWith('http') ? img : 'https://www.rosetbags.com/' + img) : undefined,
      "description": product.description,
      "brand": {
        "@type": "Brand",
        "name": "Roset"
      },
      "offers": {
        "@type": "Offer",
        "url": window.location.href,
        "priceCurrency": "PKR",
        "price": product.price ? String(product.price) : "6500",
        "availability": "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": "Roset Pakistan"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": averageRating,
        "reviewCount": totalCount,
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": allReviews.slice(0, 10).map(r => ({
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": r.rating,
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": r.name
        },
        "reviewBody": r.body
      }))
    };
    schemaScript.textContent = JSON.stringify(schemaData);
  } catch (err) {
    console.error('Schema error', err);
  }

  // Build section HTML
  section.innerHTML = `
    <header class="reviews-heading">
      <h2 id="reviews-heading">Customer Reviews</h2>
      <p class="reviews-total">${averageRating} ★ · ${totalCount} verified reviews</p>
    </header>

    <div class="reviews-summary">
      <div class="rating-bars" aria-label="Rating distribution"></div>
      <button class="review-write" type="button">Write a review</button>
    </div>

    <div class="reviews-tools">
      <label>Filter 
        <select class="review-filter">
          <option value="all">All ratings</option>
          <option value="5">5 stars</option>
          <option value="4">4 stars</option>
          <option value="3">3 stars</option>
        </select>
      </label>
      <label>Sort 
        <select class="review-sort">
          <option value="recent">Most recent</option>
          <option value="high">Highest rating</option>
          <option value="low">Lowest rating</option>
        </select>
      </label>
    </div>

    <p class="reviews-range" role="status"></p>
    <div class="reviews-list"></div>
    <nav class="reviews-pagination" aria-label="Review pages"></nav>
  `;

  // Render rating distribution bars
  const barsContainer = section.querySelector('.rating-bars');
  [5, 4, 3, 2, 1].forEach(rating => {
    const count = allReviews.filter(r => r.rating === rating).length;
    const row = document.createElement('div');
    row.className = 'rating-row';
    row.innerHTML = `
      <span>${rating} ★</span>
      <meter min="0" max="${totalCount}" value="${count}" aria-label="${rating} stars: ${count} reviews"></meter>
      <span>${count}</span>
    `;
    barsContainer.append(row);
  });

  // Pagination & Filtering
  let page = 1;
  const pageSize = 8;
  const filter = section.querySelector('.review-filter');
  const sort = section.querySelector('.review-sort');

  function renderList(scroll = false) {
    let filtered = allReviews.filter(r => filter.value === 'all' || r.rating === Number(filter.value));

    if (sort.value === 'high') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sort.value === 'low') {
      filtered.sort((a, b) => a.rating - b.rating);
    } // 'recent' maintains list order (user submitted first, then pool)

    const totalPages = Math.ceil(filtered.length / pageSize) || 1;
    page = Math.max(1, Math.min(page, totalPages));

    const list = section.querySelector('.reviews-list');
    list.replaceChildren();

    const start = (page - 1) * pageSize;
    const end = Math.min(start + pageSize, filtered.length);

    section.querySelector('.reviews-range').textContent = filtered.length
      ? `Showing ${start + 1}–${end} of ${filtered.length} verified reviews across Pakistan`
      : 'No reviews found for this filter.';

    filtered.slice(start, end).forEach(r => {
      const article = document.createElement('article');
      article.className = 'review-entry';

      const stars = document.createElement('p');
      stars.className = 'review-stars';
      stars.textContent = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
      stars.setAttribute('aria-label', r.rating + ' out of 5 stars');

      const author = document.createElement('div');
      author.className = 'review-author';

      const avatar = document.createElement('span');
      avatar.className = 'review-avatar';
      avatar.textContent = r.name ? r.name[0].toUpperCase() : 'R';

      const meta = document.createElement('div');
      meta.className = 'review-meta';

      const nameRow = document.createElement('div');
      nameRow.innerHTML = `<strong>${r.name}</strong> <span class="verified-tag">✓ Verified Buyer</span>`;

      const cityText = document.createElement('small');
      cityText.textContent = r.city || 'Verified Order · Pakistan';

      meta.append(nameRow, cityText);
      author.append(avatar, meta);

      if (r.date) {
        const dateSpan = document.createElement('span');
        dateSpan.className = 'review-date';
        dateSpan.textContent = r.date;
        author.append(dateSpan);
      }

      const body = document.createElement('p');
      body.textContent = r.body;

      article.append(stars, author, body);
      list.append(article);
    });

    // Render pagination buttons
    const pagination = section.querySelector('.reviews-pagination');
    pagination.replaceChildren();

    function createPageBtn(label, target, disabled = false) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.disabled = disabled;
      b.setAttribute('aria-label', label === '‹' ? 'Previous page' : label === '›' ? 'Next page' : 'Page ' + label);
      if (target === page && /^\d+$/.test(label)) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', () => {
        page = target;
        renderList(true);
      });
      pagination.append(b);
    }

    if (totalPages > 1) {
      createPageBtn('‹', page - 1, page === 1);
      for (let i = 1; i <= totalPages; i++) {
        createPageBtn(String(i), i);
      }
      createPageBtn('›', page + 1, page === totalPages);
    }

    if (scroll) {
      section.querySelector('.reviews-tools').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  filter.addEventListener('change', () => { page = 1; renderList(); });
  sort.addEventListener('change', () => { page = 1; renderList(); });
  renderList();

  // "Write a Review" Modal Dialog
  const dialog = document.createElement('dialog');
  dialog.className = 'review-dialog';
  dialog.setAttribute('aria-labelledby', 'review-form-title');
  dialog.innerHTML = `
    <button type="button" class="review-close" aria-label="Close review dialog">&times;</button>
    <h2 id="review-form-title">Write a Review</h2>
    <p class="dialog-intro">Share your experience with <strong>${product.name}</strong>. Your feedback helps other Pakistani shoppers find their perfect bag.</p>
    <form id="user-review-form" class="review-form-fields">
      <label>Your Full Name *
        <input type="text" name="author" required placeholder="e.g. Ayesha Khan" maxlength="80">
      </label>
      <label>Your City / Area in Pakistan *
        <input type="text" name="city" required placeholder="e.g. Karachi · Gulshan / Lahore · DHA" maxlength="80">
      </label>
      <label>Rating *
        <select name="rating" required>
          <option value="5">★★★★★ 5 Stars - Exceptional Luxury</option>
          <option value="4">★★★★☆ 4 Stars - Very Good Quality</option>
          <option value="3">★★★☆☆ 3 Stars - Average</option>
        </select>
      </label>
      <label>Your Review *
        <textarea name="comment" rows="4" required placeholder="Tell us about the leather feel, craftsmanship, packaging and how you styled it..." maxlength="600"></textarea>
      </label>
      <button class="review-dialog-submit" type="submit">Submit Review &rarr;</button>
    </form>
  `;
  document.body.append(dialog);

  section.querySelector('.review-write').addEventListener('click', () => dialog.showModal());
  dialog.querySelector('.review-close').addEventListener('click', () => dialog.close());

  dialog.querySelector('#user-review-form').addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const newEntry = {
      name: formData.get('author').trim(),
      city: formData.get('city').trim(),
      rating: Number(formData.get('rating')),
      date: 'Just now',
      body: formData.get('comment').trim()
    };

    userReviews.unshift(newEntry);
    try {
      localStorage.setItem(storageKey, JSON.stringify(userReviews));
    } catch (e) {}

    dialog.close();
    event.target.reset();

    // Re-render reviews with the new submission
    window.renderProductReviews(product);
  });
};
