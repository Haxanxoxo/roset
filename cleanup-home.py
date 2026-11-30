"""One-time home content migration; reusable behaviour lives in site-ui.js."""
from pathlib import Path
import re
root = Path(__file__).resolve().parent
p = root / 'index.html'
s = p.read_text(encoding='utf-8')
s = re.sub(r'<div class="announce">.*?</div>', '<div class="announce"><span>Everyday companions. Occasion favourites. Discover Roset.</span></div>', s, count=1, flags=re.S)
s = s.replace('<div class="logo">ROSET</div>', '<a class="logo" href="index.html" aria-label="Roset home">ROSET</a>',1)
s = re.sub(r'<nav class="nav-links" id="nav-links">.*?</nav>', '<nav class="nav-links" id="nav-links"><a href="shop-all.html">Shop all bags</a><a href="about.html">Our story</a><a href="contact.html">Contact</a></nav>',s,flags=re.S)
s = s.replace('<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg>', '<button class="nav-search" data-open-search type="button" aria-label="Search bags"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg></button>',1)
s = re.sub(r'<svg class="icon-user".*?</svg>','',s,flags=re.S)
s = s.replace('A PAIR IN<br>MOTION','A BAG FOR<br>EVERY MOMENT').replace('Fluid satin separates that move together beautifully.','From everyday favourites to evening sparkle. Find your Roset bag.')
s = s.replace('<button class="btn btn-outline">Lookbook</button>','<a class="btn btn-outline" href="#get-inspired">Explore the edit</a>')
s = s.replace('End of season sale','Everyday companions').replace('Shop the sale','Discover your next favourite')
start=s.index('  <!-- COUNTDOWN') if '  <!-- COUNTDOWN' in s else s.index('  <div class="countdown-section"')
end=s.index('  <!-- MAROON',start)
s=s[:start]+'''  <section class="edit-callout"><div><h2>A shape for every day.</h2><p>Discover totes, crossbody bags and occasion favourites in the Roset collection.</p></div><a class="btn-shop-sale" href="shop-all.html">EXPLORE ALL BAGS</a></section>\n\n'''+s[end:]
start=s.index('  <!-- BLACK FRIDAY');end=s.index('  <!-- FEATURED EDIT',start)
s=s[:start]+'''  <section class="bf-wrapper"><div class="bf-banner"><div class="bf-col bf-left"><div class="bf-upto">THE OCCASION EDIT</div><div class="bf-huge">After<br>dark.</div></div><div class="bf-divider"></div><div class="bf-col bf-right"><div class="bf-title">A LITTLE<br>SPARKLE</div><p class="bf-desc">Crystal details and statement clutches for evenings worth dressing up for.</p><a class="btn-bf-shop" href="shop-all.html?style=Clutch">EXPLORE CLUTCHES</a></div></div></section>\n\n'''+s[end:]
s=s.replace('MORE TO<br>LAYER','THE FINISHING<br>TOUCH').replace('Layer coats with dresses','The bag that brings it together').replace('Pair a sleek trench coat or a cozy oversized wool coat with your favorite midi or maxi dress for an effortlessly chic look.','Give your everyday look a new focal point. Explore rich textures, warm neutrals and bags with distinctive details.')
start=s.index('      <div class="inspire-carousel" id="inspire-carousel">');end=s.index('      <div class="nav-arrow-inspire right"',start)
s=s[:start]+'''      <div class="inspire-carousel" id="inspire-carousel"><p><a href="shop-all.html">Explore the collection</a></p></div>\n'''+s[end:]
s=s.replace('<div class="inspire-section">','<div class="inspire-section" id="get-inspired">')
s=s.replace('Make a mark on all with the &rsquo;24 Collection.','Statement totes for the days you make your own.')
start=s.index('  <!-- TESTIMONIAL SECTION');end=s.index('  <!-- CITY EDIT',start)
s=s[:start]+'''  <section class="brand-note"><p>THE ROSET POINT OF VIEW</p><h2>Small details.<br>A style that feels like you.</h2><a href="about.html">Discover our story &rarr;</a></section>\n\n'''+s[end:]
s=re.sub(r'      // Mobile hamburger menu.*?(?=      const setupCarousel)', '',s,flags=re.S)
s=re.sub(r'      // Testimonial slider.*?(?=      // Standout Pieces)', '',s,flags=re.S)
s=re.sub(r'      // Get Inspired: click to play.*?(?=      // Recreate Look)', '',s,flags=re.S)
s=s.replace('if (!panel) return;', 'if (!panel || !panel.firstElementChild) return;')
# Make carousel arrows keyboard-operable without changing their hooks.
s=re.sub(r'<div class="(nav-arrow-[^"]*)" id="([^"]*)">(\s*<svg.*?</svg>)</div>', lambda m:'<button type="button" class="'+m[1]+'" id="'+m[2]+'" aria-label="'+('Previous' if m[2].endswith('prev') else 'Next')+' items">'+m[3]+'</button>',s,flags=re.S)
s=s.replace('</body>','<script src="js/home-inspiration.js"></script>\n</body>')
p.write_text(s,encoding='utf-8')
for p in root.glob('*.html'):
 s=p.read_text(encoding='utf-8')
 if 'css/site-ui.css' not in s: s=s.replace('</head>','<link rel="stylesheet" href="css/site-ui.css">\n</head>')
 if 'js/site-ui.js' not in s: s=s.replace('</body>','<script src="js/site-ui.js"></script>\n</body>')
 s=s.replace('style=Crossbody%20bag','style=Crossbody')
 p.write_text(s,encoding='utf-8')
