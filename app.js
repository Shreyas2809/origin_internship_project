// --- Data: Products Catalog ---
const PRODUCTS = [
  // Archive Collection Items (Image 1 - Image 5) -> Belong to After Hours Collection
  {
    id: 'img-1',
    name: 'AFTER HOURS RACING EDITION 01',
    price: 4499,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'mens',
    image: 'design_assets/image 1.png',
    description: 'After hours night edition statement outfit featuring high-contrast paneling, dropped shoulders, and heavyweight organic cotton.',
    fabric: '100% Organic Heavyweight Cotton (320GSM)',
    fit: 'Oversized Boxy Silhouette',
    care: 'Machine wash cold inside out.',
    colors: ['Washed Slate', 'Charcoal']
  },
  {
    id: 'img-2',
    name: 'AFTER HOURS GRAPHIC HOODIE 02',
    price: 5799,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'unisex',
    image: 'design_assets/image 2.png',
    description: 'Double-layered fleece night edition hoodie featuring custom back patch and front kangaroo pouch.',
    fabric: '100% Ring-Spun Fleece Cotton (400GSM)',
    fit: 'Structured Streetwear Boxy Fit',
    care: 'Machine wash cold inside out.',
    colors: ['Bone White', 'Ivory']
  },
  {
    id: 'img-3',
    name: 'AFTER HOURS RACING EDITION 03',
    price: 6999,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'mens',
    image: 'design_assets/image 3.png',
    description: 'High-contrast night edition racing outfit featuring custom embroidery and dual front kangaroo pockets.',
    fabric: '80% Heavy French Terry, 20% Polyester (420GSM)',
    fit: 'Cropped Racing Fit',
    care: 'Dry clean recommended.',
    colors: ['After Hours Black', 'Crimson']
  },
  {
    id: 'img-4',
    name: 'AFTER HOURS CREWNECK 04',
    price: 3999,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'womens',
    image: 'design_assets/image 4.png',
    description: 'Minimalist grey crewneck after hours outfit engineered with clean seam paneling.',
    fabric: '100% Brushed Fleece Cotton (360GSM)',
    fit: 'Contemporary Regular Streetwear Cut',
    care: 'Machine wash cold.',
    colors: ['Heather Grey', 'Charcoal']
  },
  {
    id: 'img-5',
    name: 'AFTER HOURS HALF-ZIP SWEATSHIRT 05',
    price: 4999,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'womens',
    image: 'design_assets/image 5.png',
    description: 'Off-white zip fleece night edition outfit featuring high neck collar and silver custom hardware.',
    fabric: '100% Heavy Organic Cotton Fleece (380GSM)',
    fit: 'Relaxed Drop-Shoulder Silhouette',
    care: 'Machine wash cold inside out.',
    colors: ['Off-White', 'Ecru']
  },

  // Upperwear (13 Items)
  {
    id: 'upper-1',
    name: 'WASHED CHARCOAL OVERSIZED TEE',
    price: 2499,
    category: 'c126',
    type: 'tops',
    section: 'upperwear',
    gender: 'mens',
    image: 'design_assets/upperwear_1.png',
    description: 'Heavyweight organic cotton tee featuring a relaxed boxy fit, dropped shoulders, and a subtle vintage washed finish.',
    fabric: '100% Organic Heavyweight Cotton (280GSM)',
    fit: 'Oversized Boxy Silhouette / Dropped Shoulders',
    care: 'Machine wash cold inside out with like colors. Tumble dry low or hang dry.',
    colors: ['Washed Charcoal', 'Vintage Slate']
  },
  {
    id: 'upper-2',
    name: 'VINTAGE WHITE GRAPHIC TEE',
    price: 2799,
    category: 'c126',
    type: 'tops',
    section: 'upperwear',
    gender: 'mens',
    image: 'design_assets/upperwear_2.png',
    description: 'Constructed from 280GSM jersey cotton with dropped shoulders and subtle tonal ORIGIN screenprinted typography.',
    fabric: '100% Combed Ring-Spun Cotton (280GSM)',
    fit: 'Relaxed Streetwear Silhouette',
    care: 'Machine wash cold inside out. Do not iron directly on graphics.',
    colors: ['Vintage White', 'Bone White']
  },
  {
    id: 'upper-3',
    name: 'AFTER HOURS EMBROIDERED HOODIE',
    price: 6499,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'unisex',
    image: 'design_assets/upperwear_3.png',
    description: 'Double-layered heavyweight fleece hoodie featuring custom back patch and front kangaroo pouch.',
    fabric: '80% Heavy French Terry, 20% Polyester (420GSM)',
    fit: 'Structured Boxy Fit with Cuffed Hem',
    care: 'Dry clean recommended or machine wash cold on delicate cycle.',
    colors: ['Washed Black', 'After Hours Red']
  },
  {
    id: 'upper-4',
    name: 'MINIMALIST GREY CREWNECK',
    price: 3999,
    category: 'c126',
    type: 'tops',
    section: 'upperwear',
    gender: 'mens',
    image: 'design_assets/upperwear_4.png',
    description: 'Ultra-soft fleece crewneck with clean ribbed collar, minimalist chest embroidery, and custom seam paneling.',
    fabric: '100% Brushed Fleece Cotton (360GSM)',
    fit: 'Contemporary Regular Streetwear Cut',
    care: 'Machine wash cold. Cool iron if needed.',
    colors: ['Heather Grey', 'Charcoal']
  },
  {
    id: 'upper-5',
    name: 'SIGNATURE ZIP SWEATSHIRT',
    price: 5499,
    category: 'c126',
    type: 'tops',
    section: 'upperwear',
    gender: 'womens',
    image: 'design_assets/upperwear_5.png',
    description: 'Minimalist half-zip sweatshirt in off-white fleece with high neck collar and silver custom hardware.',
    fabric: '100% Heavy Organic Cotton Fleece (380GSM)',
    fit: 'Relaxed Drop-Shoulder Silhouette',
    care: 'Machine wash cold inside out with silver zipper pulled up.',
    colors: ['Off-White', 'Ecru']
  },
  {
    id: 'upper-6',
    name: 'CONTRAST STITCH RED EDITION TEE',
    price: 2999,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'womens',
    image: 'design_assets/upperwear_6.png',
    description: 'Statement dark tee featuring contrast white topstitching and custom relaxed silhouette.',
    fabric: '100% Heavyweight Cotton Jersey (260GSM)',
    fit: 'Boxy Drop Shoulder',
    care: 'Machine wash cold inside out.',
    colors: ['Pitch Black / Red Ground']
  },
  {
    id: 'upper-7',
    name: 'ATHLETIC TANK C126',
    price: 1999,
    category: 'c126',
    type: 'tops',
    section: 'upperwear',
    gender: 'womens',
    image: 'design_assets/upperwear_7.png',
    description: 'Breathable ribbed cotton athletic tank built for summer layering or standalone statement wear.',
    fabric: '95% Ribbed Cotton, 5% Elastane (220GSM)',
    fit: 'Form-Fitting Sculpted Cut',
    care: 'Machine wash cold. Tumble dry low.',
    colors: ['Obsidian Black', 'Chalk White']
  },
  {
    id: 'upper-8',
    name: 'AFTER HOURS RACING JACKET',
    price: 7999,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'mens',
    image: 'design_assets/upperwear_8.png',
    description: 'High-contrast paneling racing jacket featuring vintage graphic patch detailing and durable water-resistant shell.',
    fabric: '100% Heavy Nylon Twill, Satin Lining',
    fit: 'Cropped Racing Fit with Ribbed Waistband',
    care: 'Specialist dry clean only.',
    colors: ['Black & White Paneling']
  },
  {
    id: 'upper-9',
    name: 'OVERSIZED WORKWEAR SHIRT',
    price: 4499,
    category: 'c126',
    type: 'tops',
    section: 'upperwear',
    gender: 'mens',
    image: 'design_assets/upperwear_9.png',
    description: 'Heavy twill button-down shirt with dual flap chest pockets and reinforced triple stitching.',
    fabric: '100% Heavy Cotton Canvas Twill (310GSM)',
    fit: 'Oversized Layering Overshirt Fit',
    care: 'Machine wash cold with like colors.',
    colors: ['Washed Tan', 'Workwear Olive']
  },
  {
    id: 'upper-10',
    name: 'ESSENTIAL BLACK HOODIE',
    price: 5799,
    category: 'c126',
    type: 'tops',
    section: 'upperwear',
    gender: 'unisex',
    image: 'design_assets/upperwear_10.png',
    description: 'Heavyweight black pullover hoodie with metal aglets, lined hood, and deep kangaroo pocket.',
    fabric: '100% Ring-Spun Fleece Cotton (400GSM)',
    fit: 'Boxy Heavyweight Hood Fit',
    care: 'Machine wash cold, hang dry.',
    colors: ['Deep Jet Black']
  },
  {
    id: 'upper-11',
    name: 'MOONLIGHT GRAPHIC LONGSLEEVE',
    price: 3499,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'womens',
    image: 'design_assets/upperwear_11.png',
    description: 'Heavyweight long-sleeve tee with custom sleeve typography graphics and durable ribbed cuffs.',
    fabric: '100% Combed Cotton (280GSM)',
    fit: 'Relaxed Streetwear Longsleeve',
    care: 'Machine wash cold inside out.',
    colors: ['Moonlight Black']
  },
  {
    id: 'upper-12',
    name: 'RAW EDGE BOX SHIRT',
    price: 3799,
    category: 'c126',
    type: 'tops',
    section: 'upperwear',
    gender: 'womens',
    image: 'design_assets/upperwear_12.png',
    description: 'Boxy silhouette woven shirt featuring subtle raw hem finishing and mother-of-pearl buttons.',
    fabric: '100% Brushed Cotton Linen Blend',
    fit: 'Wide Square Boxy Silhouette',
    care: 'Machine wash cold, line dry.',
    colors: ['Raw Oatmeal']
  },
  {
    id: 'upper-13',
    name: 'ORIGIN ARCHIVE BOMBER JACKET',
    price: 8999,
    category: 'after-hours',
    type: 'tops',
    section: 'upperwear',
    gender: 'mens',
    image: 'design_assets/upperwear_13.png',
    description: 'Insulated streetwear bomber jacket with utility sleeve pocket, ribbed cuffs, and quilted satin lining.',
    fabric: '100% Flight Nylon Outer, Polyester Fill',
    fit: 'Classic Oversized Flight Bomber Cut',
    care: 'Dry clean only.',
    colors: ['Archive Sage', 'Matte Black']
  },

  // Bottomwear (14 Items)
  {
    id: 'bottom-1',
    name: 'WIDE-LEG FLEECE SWEATPANTS',
    price: 3999,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'womens',
    image: 'design_assets/bottomwear_1.png',
    description: 'Heavy fleece wide-leg sweatpants in natural off-white with internal drawstrings and deep side slant pockets.',
    fabric: '100% Organic Heavyweight Fleece (380GSM)',
    fit: 'Wide Leg Fluid Drape Fit',
    care: 'Machine wash cold. Flat dry.',
    colors: ['Off-White', 'Cream']
  },
  {
    id: 'bottom-2',
    name: 'UTILITY CARGO PANTS',
    price: 4799,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'mens',
    image: 'design_assets/bottomwear_2.png',
    description: 'Relaxed wide-leg cargo pants built with heavy cotton twill, featuring deep utility pockets and adjustable ankle cinches.',
    fabric: '100% Cotton Canvas Twill (340GSM)',
    fit: 'Relaxed Straight Cargo Cut',
    care: 'Machine wash cold inside out.',
    colors: ['Utility Olive', 'Tactical Black']
  },
  {
    id: 'bottom-3',
    name: 'PLEATED MOVEMENT TROUSERS',
    price: 3999,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'womens',
    image: 'design_assets/bottomwear_3.png',
    description: 'Tailored wide-leg trousers in a neutral coffee tone designed with front box pleats for effortless fluid movement.',
    fabric: '65% Polyester, 35% Rayon Suiting Fabric',
    fit: 'High-Waisted Pleated Wide Leg',
    care: 'Dry clean or hand wash cold.',
    colors: ['Coffee Tan', 'Taupe']
  },
  {
    id: 'bottom-4',
    name: 'TAILORED RELAXED CHINOS',
    price: 4499,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'mens',
    image: 'design_assets/bottomwear_4.png',
    description: 'Modern relaxed fit chinos with structured waistband, coin pocket, and subtle back welt pockets.',
    fabric: '98% Cotton Twill, 2% Elastane',
    fit: 'Relaxed Tapered Fit',
    care: 'Machine wash cold with like colors.',
    colors: ['Khaki Beige', 'Navy']
  },
  {
    id: 'bottom-5',
    name: 'WASHED DENIM BAGGY JEANS',
    price: 5999,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'unisex',
    image: 'design_assets/bottomwear_5.png',
    description: 'Vintage washed 14oz cotton denim featuring a classic 5-pocket layout and signature wide leg room.',
    fabric: '100% Heavyweight Rigid Denim (14oz)',
    fit: 'Loose Baggy Skate Cut',
    care: 'Wash cold inside out. Line dry.',
    colors: ['Washed Light Blue']
  },
  {
    id: 'bottom-6',
    name: 'AFTER HOURS TRACK PANTS',
    price: 4199,
    category: 'after-hours',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'mens',
    image: 'design_assets/bottomwear_6.png',
    description: 'Lightweight technical nylon track pants featuring contrast side piping and zipped leg openings.',
    fabric: '100% Crinkle Nylon Outer, Mesh Lining',
    fit: 'Relaxed Athletic Fit with Adjustable Hem',
    care: 'Machine wash cold.',
    colors: ['Midnight Black / White Piping']
  },
  {
    id: 'bottom-7',
    name: 'BLACK PLEATED FORMAL TROUSERS',
    price: 4999,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'womens',
    image: 'design_assets/bottomwear_7.png',
    description: 'Dark tailored formal trousers with front pleats, custom belt loops, and smooth architectural draping.',
    fabric: '70% Fine Wool Blend, 30% Polyester',
    fit: 'Tailored Wide Straight Fit',
    care: 'Dry clean only.',
    colors: ['Jet Black']
  },
  {
    id: 'bottom-8',
    name: 'RAW HEM UTILITY SHORTS',
    price: 2999,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'mens',
    image: 'design_assets/bottomwear_8.png',
    description: 'Heavy cotton twill relaxed shorts with raw hem finish, elastic waist, and deep slant pockets.',
    fabric: '100% Washed Cotton Canvas (300GSM)',
    fit: 'Above-the-Knee Boxy Fit',
    care: 'Machine wash cold.',
    colors: ['Washed Olive', 'Slate']
  },
  {
    id: 'bottom-9',
    name: 'COMPRESSION LEGGINGS C126',
    price: 2499,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'womens',
    image: 'design_assets/bottomwear_9.png',
    description: 'Performance stretch base layer designed for active movement, compression support, and seasonal layering.',
    fabric: '85% Recycled Polyester, 15% Spandex',
    fit: 'Ergonomic Compression Fit',
    care: 'Machine wash cold with like colors.',
    colors: ['Matte Black']
  },
  {
    id: 'bottom-10',
    name: 'HEAVYWEIGHT FLEECE JOGGERS',
    price: 3999,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'mens',
    image: 'design_assets/bottomwear_10.png',
    description: 'Tapered fleece joggers with thick ribbed ankle cuffs and secure zipped back pocket.',
    fabric: '100% Heavy Brushed Fleece Cotton (380GSM)',
    fit: 'Tapered Streetwear Jogger',
    care: 'Machine wash cold.',
    colors: ['Heather Charcoal']
  },
  {
    id: 'bottom-11',
    name: 'CARGO SHORTS BLACK EDITION',
    price: 3299,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'mens',
    image: 'design_assets/bottomwear_11.png',
    description: 'Multi-pocket tactical cargo shorts in heavy black cotton twill with metal D-ring attachment.',
    fabric: '100% Cotton Ripstop Twill',
    fit: 'Relaxed Cargo Short Fit',
    care: 'Machine wash cold inside out.',
    colors: ['Tactical Black']
  },
  {
    id: 'bottom-12',
    name: 'LOOSE FIT CORDUROY PANTS',
    price: 5299,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'womens',
    image: 'design_assets/bottomwear_12.png',
    description: 'Soft ribbed corduroy trousers with relaxed drop crotch, deep side pockets, and cuffed hem.',
    fabric: '100% Cotton 8-Wale Corduroy',
    fit: 'Loose Wide Fit',
    care: 'Machine wash cold. Turn inside out.',
    colors: ['Espresso Brown', 'Camel']
  },
  {
    id: 'bottom-13',
    name: 'ARCHIVE STRAIGHT LEG JEANS',
    price: 5799,
    category: 'after-hours',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'mens',
    image: 'design_assets/bottomwear_13.png',
    description: 'Classic straight leg dark wash jeans with custom ORIGIN hardware and heavy contrast stitching.',
    fabric: '100% Raw Selvedge Cotton Denim (13.5oz)',
    fit: 'Classic Straight Leg Fit',
    care: 'Wash cold after extended wear.',
    colors: ['Raw Dark Indigo']
  },
  {
    id: 'bottom-14',
    name: 'ESSENTIAL COMFORT SHORTS',
    price: 2799,
    category: 'c126',
    type: 'bottomwear',
    section: 'bottomwear',
    gender: 'womens',
    image: 'design_assets/bottomwear_14.png',
    description: 'Everyday lounge shorts crafted from soft french terry cotton with elastic waist and custom drawstrings.',
    fabric: '100% French Terry Cotton (320GSM)',
    fit: 'Relaxed Comfort Cut',
    care: 'Machine wash cold.',
    colors: ['Washed Black', 'Oatmeal']
  }
];

// --- State Management ---
let cart = loadCartFromStorage();
let activeHeroSlide = 0;
let heroInterval = null;
let currentFilter = 'all';
let currentSort = 'featured';
let searchQuery = '';
let selectedSize = 'M';
let selectedQty = 1;
let activeQuickViewId = null;

// --- LocalStorage Cart Handling ---
function loadCartFromStorage() {
  try {
    const stored = localStorage.getItem('origin_cart');
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem('origin_cart', JSON.stringify(cart));
  } catch (e) {}
}

// --- Hero Slider Logic ---
function initHeroSlider() {
  const bgSlides = document.querySelectorAll('.hero-bg-slide');
  const modelSlides = document.querySelectorAll('.hero-model-slide');
  const cardImg = document.getElementById('hero-card-image');
  const heroCta = document.getElementById('hero-cta-button');
  const dots = document.querySelectorAll('.hero-dot');

  if (!bgSlides.length) return;

  const cardImages = [
    'design_assets/after hours collection theme.png',
    'design_assets/C126 collection theme.png'
  ];

  window.setHeroSlide = function(index) {
    activeHeroSlide = index;

    bgSlides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    modelSlides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    if (cardImg) cardImg.src = cardImages[index];

    if (heroCta) {
      if (index === 1) heroCta.classList.add('dark-btn');
      else heroCta.classList.remove('dark-btn');
    }

    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  };

  heroInterval = setInterval(() => {
    const nextSlide = (activeHeroSlide + 1) % 2;
    window.setHeroSlide(nextSlide);
  }, 5000);
}

// --- Render Products (Single & Multi-Section Support) ---
function renderProducts() {
  // If we are on shop.html with dual section containers
  const upperGrid = document.getElementById('upperwear-grid');
  const bottomGrid = document.getElementById('bottomwear-grid');
  const singleGrid = document.getElementById('products-grid');
  const upperSection = document.getElementById('upperwear-section');
  const bottomSection = document.getElementById('bottomwear-section');

  // Filter products by search & tab
  let filtered = PRODUCTS.filter(prod => {
    // Search query check
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = prod.name.toLowerCase().includes(q);
      const matchDesc = prod.description.toLowerCase().includes(q);
      const matchCat = prod.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    // Category / Section check
    if (currentFilter === 'all') return true;
    if (currentFilter === 'c126' || currentFilter === 'origin-c126') return prod.category === 'c126';
    if (currentFilter === 'after-hours') return prod.category === 'after-hours';
    if (currentFilter === 'upperwear' || currentFilter === 'tops') return prod.section === 'upperwear';
    if (currentFilter === 'bottomwear') return prod.section === 'bottomwear';
    return true;
  });

  // Sort products
  filtered = sortProducts(filtered, currentSort);

  // Update counts if counter elements exist
  const totalCountEl = document.getElementById('total-item-count');
  const upperCountEl = document.getElementById('upperwear-count');
  const bottomCountEl = document.getElementById('bottomwear-count');
  
  if (totalCountEl) totalCountEl.textContent = PRODUCTS.length;
  if (upperCountEl) upperCountEl.textContent = PRODUCTS.filter(p => p.section === 'upperwear').length;
  if (bottomCountEl) bottomCountEl.textContent = PRODUCTS.filter(p => p.section === 'bottomwear').length;

  // Dedicated shop.html rendering
  if (upperGrid && bottomGrid) {
    const upperItems = filtered.filter(p => p.section === 'upperwear');
    const bottomItems = filtered.filter(p => p.section === 'bottomwear');

    // Section visibility depending on filter
    if (upperSection) upperSection.style.display = (currentFilter === 'bottomwear') ? 'none' : 'block';
    if (bottomSection) bottomSection.style.display = (currentFilter === 'upperwear' || currentFilter === 'tops') ? 'none' : 'block';

    upperGrid.innerHTML = upperItems.length ? upperItems.map(createProductCardHTML).join('') : '<p class="no-items">No upperwear items match your search.</p>';
    bottomGrid.innerHTML = bottomItems.length ? bottomItems.map(createProductCardHTML).join('') : '<p class="no-items">No bottomwear items match your search.</p>';
    return;
  }

  // Single grid rendering (index.html New In scroll bar - 6 specific featured outfits)
  if (singleGrid) {
    const featuredIds = ['img-1', 'upper-2', 'upper-5', 'upper-12', 'bottom-6', 'bottom-12'];
    const featuredItems = featuredIds
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter(Boolean);

    singleGrid.innerHTML = featuredItems.length ? featuredItems.map(createProductCardHTML).join('') : '<p class="no-items">No items match your selection.</p>';
  }
}

function initProductsScroll() {
  const container = document.getElementById('products-grid');
  const prevBtn = document.getElementById('scroll-prev-btn');
  const nextBtn = document.getElementById('scroll-next-btn');

  if (!container) return;

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      container.scrollBy({ left: -340, behavior: 'smooth' });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      container.scrollBy({ left: 340, behavior: 'smooth' });
    });
  }
}

function sortProducts(list, sortType) {
  const arr = [...list];
  if (sortType === 'price-low') {
    arr.sort((a, b) => a.price - b.price);
  } else if (sortType === 'price-high') {
    arr.sort((a, b) => b.price - a.price);
  } else if (sortType === 'name') {
    arr.sort((a, b) => a.name.localeCompare(b.name));
  }
  return arr;
}

function createProductCardHTML(product) {
  const sectionLabel = product.section === 'upperwear' ? 'Upperwear' : 'Bottomwear';
  return `
    <div class="product-card" onclick="openQuickView('${product.id}')">
      <div class="product-img-wrapper">
        <span class="product-section-tag">${sectionLabel}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-card-overlay">
          <button class="quick-view-btn" onclick="event.stopPropagation(); openQuickView('${product.id}')">
            <i class="ri-eye-line"></i> Quick View
          </button>
          <button class="quick-add-btn" onclick="event.stopPropagation(); addToCart('${product.id}')">
            Quick Add +
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-meta-row">
          <span class="product-type-badge">${product.category.toUpperCase()}</span>
          <span class="product-sku">${product.id.toUpperCase()}</span>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
      </div>
    </div>
  `;
}

// --- Filter & Search Controls ---
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentFilter = target.getAttribute('data-filter') || 'all';
      renderProducts();
    });
  });

  const searchInput = document.getElementById('shop-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  const sortSelect = document.getElementById('shop-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderProducts();
    });
  }
}

// --- URL Parameter Parsing ---
function parseURLParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const cat = urlParams.get('category');
  const prodId = urlParams.get('product');

  if (cat) {
    currentFilter = cat.toLowerCase();
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      if (btn.getAttribute('data-filter') === currentFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  if (prodId) {
    setTimeout(() => {
      openQuickView(prodId);
    }, 200);
  }
}

// --- Cart Operations ---
function addToCart(productId, size = 'M', qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);
  if (existingIndex > -1) {
    cart[existingIndex].qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      section: product.section,
      size: size,
      qty: qty
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`Added "${product.name}" (${size}) to your bag`);
}

function updateQty(productId, size, delta) {
  const item = cart.find(i => i.id === productId && i.size === size);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => !(i.id === productId && i.size === size));
  }
  saveCartToStorage();
  updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById('cart-badge-count');
  const drawerCount = document.getElementById('cart-drawer-count');
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal-price');

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (badge) badge.textContent = totalCount;
  if (drawerCount) drawerCount.textContent = totalCount;
  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-state">
        <i class="ri-shopping-bag-line" style="font-size: 3rem; color: #ccc;"></i>
        <p style="margin-top: 1rem; color: #777;">Your bag is currently empty.</p>
        <button class="btn-pill-header" style="margin-top: 1.5rem; background: var(--color-accent-red); color: white;" onclick="document.getElementById('cart-overlay').classList.remove('active');">Start Shopping</button>
      </div>
    `;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <span class="cart-item-price">₹${item.price.toLocaleString('en-IN')} &bull; Size ${item.size}</span>
        <div class="cart-qty-controls">
          <button class="qty-btn" onclick="updateQty('${item.id}', '${item.size}', -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', '${item.size}', 1)">+</button>
        </div>
      </div>
      <button class="cart-remove-btn" onclick="updateQty('${item.id}', '${item.size}', -${item.qty})" aria-label="Remove item">
        <i class="ri-delete-bin-line"></i>
      </button>
    </div>
  `).join('');
}

// --- Cart Drawer Controls ---
function initCartDrawer() {
  const overlay = document.getElementById('cart-overlay');
  const openBtn = document.getElementById('open-cart-btn');
  const closeBtn = document.getElementById('close-cart-btn');

  if (openBtn && overlay) {
    openBtn.addEventListener('click', () => overlay.classList.add('active'));
  }
  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
  }
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('active');
    });
  }
}

// --- Rich Product Detail View Modal ---
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  activeQuickViewId = productId;
  selectedSize = 'M';
  selectedQty = 1;

  const modal = document.getElementById('quickview-modal');
  if (!modal) return;

  const img = document.getElementById('modal-product-img');
  const title = document.getElementById('modal-product-title');
  const price = document.getElementById('modal-product-price');
  const desc = document.getElementById('modal-product-desc');
  const fabricEl = document.getElementById('modal-product-fabric');
  const fitEl = document.getElementById('modal-product-fit');
  const careEl = document.getElementById('modal-product-care');
  const colorsEl = document.getElementById('modal-product-colors');
  const qtyInput = document.getElementById('modal-qty-value');

  if (img) img.src = product.image;
  if (title) title.textContent = product.name;
  if (price) price.textContent = `₹${product.price.toLocaleString('en-IN')}`;
  if (desc) desc.textContent = product.description;
  if (fabricEl) fabricEl.textContent = product.fabric || '100% Premium Cotton';
  if (fitEl) fitEl.textContent = product.fit || 'Oversized Contemporary Fit';
  if (careEl) careEl.textContent = product.care || 'Machine wash cold inside out.';
  if (colorsEl && product.colors) {
    colorsEl.innerHTML = product.colors.map(c => `<span class="color-badge">${c}</span>`).join('');
  }
  if (qtyInput) qtyInput.textContent = selectedQty;

  // Reset size options UI
  const sizeOptions = document.querySelectorAll('.size-option');
  sizeOptions.forEach(opt => {
    if (opt.getAttribute('data-size') === selectedSize) {
      opt.classList.add('active');
    } else {
      opt.classList.remove('active');
    }
  });

  // Render recommended products
  renderRecommendedProducts(product);

  // Reset scroll position of modal info panel to top
  const modalInfo = modal.querySelector('.modal-info');
  if (modalInfo) modalInfo.scrollTop = 0;

  modal.classList.add('active');
}

function renderRecommendedProducts(currentProduct) {
  const recContainer = document.getElementById('modal-recommended-grid');
  if (!recContainer) return;

  // Find complementary products (e.g. if current is upperwear, pick bottomwear & vice-versa)
  const otherSection = currentProduct.section === 'upperwear' ? 'bottomwear' : 'upperwear';
  const recs = PRODUCTS.filter(p => p.section === otherSection).slice(0, 3);

  recContainer.innerHTML = recs.map(rec => `
    <div class="rec-card" onclick="openQuickView('${rec.id}')">
      <img src="${rec.image}" alt="${rec.name}">
      <div class="rec-info">
        <h4>${rec.name}</h4>
        <span>₹${rec.price.toLocaleString('en-IN')}</span>
      </div>
    </div>
  `).join('');
}

function initQuickView() {
  const modal = document.getElementById('quickview-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const addBtn = document.getElementById('modal-add-to-cart-btn');
  const decQtyBtn = document.getElementById('modal-qty-dec');
  const incQtyBtn = document.getElementById('modal-qty-inc');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      if (activeQuickViewId) {
        addToCart(activeQuickViewId, selectedSize, selectedQty);
        modal.classList.remove('active');
      }
    });
  }

  if (decQtyBtn) {
    decQtyBtn.addEventListener('click', () => {
      if (selectedQty > 1) {
        selectedQty--;
        const qtyInput = document.getElementById('modal-qty-value');
        if (qtyInput) qtyInput.textContent = selectedQty;
      }
    });
  }

  if (incQtyBtn) {
    incQtyBtn.addEventListener('click', () => {
      selectedQty++;
      const qtyInput = document.getElementById('modal-qty-value');
      if (qtyInput) qtyInput.textContent = selectedQty;
    });
  }

  // Size option selectors inside modal
  const sizeOptions = document.querySelectorAll('.size-option');
  sizeOptions.forEach(opt => {
    opt.addEventListener('click', (e) => {
      sizeOptions.forEach(o => o.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      selectedSize = target.getAttribute('data-size') || target.textContent.trim();
    });
  });

  // Accordions logic in product modal
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      item.classList.toggle('active');
    });
  });
}

// --- Toast Notifications ---
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerHTML = `<i class="ri-checkbox-circle-fill" style="color: var(--color-accent-red); font-size: 1.2rem;"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// --- Header Scroll Effect ---
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function scrollToProducts() {
  const section = document.getElementById('products') || document.getElementById('catalog');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.location.href = 'shop.html';
  }
}

function handleCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }
  alert('Thank you for choosing ORIGIN. Proceeding to Secure Checkout.');
  cart = [];
  saveCartToStorage();
  updateCartUI();
  const overlay = document.getElementById('cart-overlay');
  if (overlay) overlay.classList.remove('active');
}

// --- DOM Ready Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  initHeroSlider();
  initFilters();
  initCartDrawer();
  initQuickView();
  initHeaderScroll();
  initProductsScroll();
  updateCartUI();
  parseURLParams();
  renderProducts();
});

