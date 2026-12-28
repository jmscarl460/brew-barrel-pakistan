const WHATSAPP_NUMBER = "923228453467";

const menuItems = [
  // 01 The Coffee Classics
  { name: "Espresso", price: 350, category: "coffee-classics" },
  { name: "Americano", price: 450, category: "coffee-classics" },
  { name: "Cappuccino", price: 550, category: "coffee-classics" },
  { name: "Café Latte", price: 550, category: "coffee-classics" },
  { name: "Hot Chocolate", price: 600, category: "coffee-classics" },
  { name: "Mocha", price: 650, category: "coffee-classics" },
  { name: "Dark Mocha", price: 700, category: "coffee-classics" },
  { name: "White Mocha", price: 700, category: "coffee-classics" },

  // 02 The Flavoured Affair
  { name: "Mocha (Flavoured)", price: 700, category: "flavoured-affair" },
  { name: "Spanish Latte", price: 650, category: "flavoured-affair" },
  { name: "Hazelnut Latte", price: 650, category: "flavoured-affair" },
  { name: "Vanilla Latte", price: 650, category: "flavoured-affair" },
  { name: "Caramel Latte", price: 650, category: "flavoured-affair" },
  { name: "Butterscotch Latte", price: 700, category: "flavoured-affair" },
  { name: "Peanut Butter Latte", price: 700, category: "flavoured-affair" },
  { name: "Pistachio Latte", price: 700, category: "flavoured-affair" },

  // 03 The Frappe Affair
  { name: "Caramel Frappe", price: 850, category: "frappe-affair" },
  { name: "Hazelnut Frappe", price: 850, category: "frappe-affair" },
  { name: "Vanilla Frappe", price: 850, category: "frappe-affair" },
  { name: "Peanut Butter Frappe", price: 850, category: "frappe-affair" },
  { name: "Butterscotch Frappe", price: 850, category: "frappe-affair" },
  { name: "Pistachio Frappe", price: 900, category: "frappe-affair" },
  { name: "Nutella Frappe", price: 850, category: "frappe-affair" },
  { name: "Strawberry Frappe", price: 850, category: "frappe-affair" },
  { name: "Kinder Frappe", price: 850, category: "frappe-affair" },

  // 04 The Iced Edit
  { name: "Iced Americano", price: 500, category: "iced-edit" },
  { name: "Iced Latte", price: 650, category: "iced-edit" },
  { name: "Iced Spanish Latte", price: 750, category: "iced-edit" },
  { name: "Iced Hazelnut Latte", price: 750, category: "iced-edit" },
  { name: "Iced Vanilla Latte", price: 750, category: "iced-edit" },
  { name: "Iced Caramel Latte", price: 750, category: "iced-edit" },
  { name: "Iced Butterscotch Latte", price: 750, category: "iced-edit" },
  { name: "Iced Peanut Butter Latte", price: 750, category: "iced-edit" },
  { name: "Iced Pistachio Latte", price: 800, category: "iced-edit" },
  { name: "Iced Mocha", price: 700, category: "iced-edit" },
  { name: "Iced Dark Mocha", price: 750, category: "iced-edit" },
  { name: "Iced White Mocha", price: 750, category: "iced-edit" },

  // 05 The Matcha Ritual
  { name: "Brew Classic Matcha", price: 950, category: "matcha-ritual", note: "Hot/cold" },
  { name: "Strawberry Matcha", price: 999, category: "matcha-ritual", note: "Cold" },
  { name: "Vanilla Matcha", price: 999, category: "matcha-ritual", note: "Cold" },

  // 06 The Burger Society
  { name: "Double Smashed Beef Burger", price: 1499, category: "burger-society", note: "Fries & regular drink" },
  { name: "Cheese Lover Beef Burger", price: 1599, category: "burger-society", note: "Fries & regular drink" },
  { name: "Chicken Fillet Supreme Burger", price: 750, category: "burger-society" },
  { name: "The Big Grilled Chicken Burger", price: 650, category: "burger-society" },
  { name: "Chicken Crunch Burger", price: 580, category: "burger-society" },
  { name: "Big Daddy Burger", price: 950, category: "burger-society" },

  // 07 Between The Breads
  { name: "Stuffed Chicken Sandwich", price: 699, category: "between-breads" },
  { name: "Club Sandwich", price: 699, category: "between-breads" },
  { name: "Grilled Chicken Sandwich", price: 600, category: "between-breads" },
  { name: "Triple Decker Sandwich", price: 899, category: "between-breads" },

  // 08 Pasta Perfection
  { name: "Alfredo Pasta", price: 999, category: "pasta-perfection" },
  { name: "Penne Arrabiata Pasta", price: 949, category: "pasta-perfection" },

  // 09 The Sizzling Affair
  { name: "Mexican Steak", price: 1499, category: "sizzling-affair" },
  { name: "Moroccan Steak", price: 1499, category: "sizzling-affair" },
  { name: "Tarragon Steak", price: 1550, category: "sizzling-affair" },
  { name: "Mushroom Steak", price: 1499, category: "sizzling-affair" },
  { name: "Black Pepper Steak", price: 1499, category: "sizzling-affair" },

  // 10 Crave Corner
  { name: "Peri Peri Bites", price: 699, category: "crave-corner", note: "6-pcs" },
  { name: "Belford Stuffed Chicken", price: 1400, category: "crave-corner" },
  { name: "Nuggets", price: 549, category: "crave-corner", note: "6-pcs" },
  { name: "Plain Fries", price: 300, category: "crave-corner" },
  { name: "Loaded Fries", price: 600, category: "crave-corner" },
  { name: "Honey Wings", price: 650, category: "crave-corner", note: "6-pcs" },
  { name: "Hot Garlic Wings", price: 650, category: "crave-corner", note: "6-pcs" },
  { name: "Stuffed Chicken", price: 1350, category: "crave-corner" },

  // The Sweet Collection
  { name: "Red Velvet Cake (Slice)", price: 500, categories: ["sweet-collection", "red-velvet-cake"], note: "Slice" },
  { name: "Red Velvet Cake (2.5-lbs)", price: 3500, categories: ["sweet-collection", "red-velvet-cake"], note: "Whole cake · 2.5 lbs" },
  { name: "Three Milk Lotus Cake (Slice)", price: 500, categories: ["sweet-collection", "three-milk-lotus"], note: "Slice" },
  { name: "Three Milk Lotus Cake (2.5-lbs)", price: 3500, categories: ["sweet-collection", "three-milk-lotus"], note: "Whole cake · 2.5 lbs" },
  { name: "Nutella Cake (Slice)", price: 650, categories: ["sweet-collection", "nutella-cake"], note: "Slice" },
  { name: "Nutella Cake (3-lbs)", price: 4500, categories: ["sweet-collection", "nutella-cake"], note: "Whole cake · 3 lbs" },

  // 14 Brownies
  { name: "Nutella Brownie", price: 650, category: "brownies" },
  { name: "Plain Chocolate Brownie", price: 450, category: "brownies" },
  { name: "Lotus Brownie", price: null, category: "brownies" },

  // 15 Cookies
  { name: "Plain Cookie", price: 300, category: "cookies" },
  { name: "Chocolate Chip Cookie", price: 350, category: "cookies" },
  { name: "White Chocolate Chip Cookie", price: 350, category: "cookies" }
];

const reviewsData = [
  {
    author: "sheikh khizar",
    en: "Had a wonderful experience at Brew and Barrel! The ambiance is beautiful, the service is excellent, and the staff is very friendly and welcoming. Tried their Vanilla Frappe and Spanish Iced Latte, and both tasted amazing. Definitely a must-visit place for coffee lovers. Highly recommended!",
    ur: "بریو اینڈ بیرل پر بہترین تجربہ رہا! ماحول بہت خوبصورت ہے، سروس لاجواب ہے اور عملہ بہت دوستانہ اور خوش اخلاق ہے۔ میں نے ونیلا فراپے اور اسپینش آئسڈ لیٹے ٹرائی کیا، دونوں کا ذائقہ کمال تھا۔ کافی کے شوقین افراد کو ضرور جانا چاہیے۔"
  },
  {
    author: "Bilal Gemini",
    en: "Really loved this place! The coffee was great, food was delicious, and the atmosphere was so nice and cozy. The staff was friendly too. Definitely one of the best spots to hang out with friends. Will surely visit again!",
    ur: "یہ جگہ واقعی بہت پسند آئی! کافی بہترین تھی، کھانا مزیدار تھا اور ماحول بہت خوشگوار اور پرسکون تھا۔ عملہ بھی کافی دوستانہ ہے۔ دوستوں کے ساتھ بیٹھنے کے لیے بہترین جگہ ہے، دوبارہ ضرور آئیں گے!"
  },
  {
    author: "Zohaib Naseer",
    en: "We visited this place 3 times. We tried burgers, sandwiches and coffees. Rich taste, good ambiance, fast and friendly service.",
    ur: "ہم نے یہاں تین بار وزٹ کیا۔ برگر، سینڈوچ اور کافی ٹرائی کی۔ بھرپور ذائقہ، بہترین ماحول، اور تیز و دوستانہ سروس۔"
  },
  {
    author: "Fatima riaz",
    en: "Spanish latte was fantastic. Food taste is also good. Cafe vibe and ambiance is very good. Above all, prices are very reasonable. Highly recommended.",
    ur: "اسپینش لیٹے لاجواب تھی۔ کھانے کا ذائقہ بھی اچھا ہے۔ کیفے کا ماحول بہت زبردست ہے اور سب سے بڑھ کر قیمتیں بہت مناسب ہیں۔ ضرور وزٹ کریں۔"
  },
  {
    author: "Zainul Naeem",
    en: "Amazing coffee, amazing taste, amazing ambiance. The staff is so polite and the coffee is just perfect. Must try!",
    ur: "لاجواب کافی، بہترین ذائقہ اور شاندار ماحول۔ عملہ بہت خوش اخلاق ہے اور کافی بالکل پرفیکٹ ہے۔ ضرور ٹرائی کریں!"
  },
  {
    author: "Nadeem Ahmad",
    en: "Today me and my friend visited Brew and Barrel Cafe. We ordered fillet burger and grilled burger. Delicious taste, charming ambience, fast and friendly service.",
    ur: "آج میں نے اور میرے دوست نے بریو اینڈ بیرل کیفے کا وزٹ کیا۔ ہم نے فلٹ برگر اور گرلڈ برگر آرڈر کیا۔ مزیدار ذائقہ، دلکش ماحول اور تیز و دوستانہ سروس۔"
  }
];

const starSvg = '<svg class="icon-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

const formatPrice = (price) =>
  price === null ? "Ask in store" : `PKR ${price.toLocaleString("en-PK")}.00`;

let activeCategory = "all";
let searchTerm = "";
const cart = new Map();

const menuGrid = document.getElementById("menu-grid");
const menuEmpty = document.getElementById("menu-empty");
const menuSearch = document.getElementById("menu-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const reviewsGrid = document.getElementById("reviews-grid");
const langButtons = document.querySelectorAll(".lang-btn");

// Cart elements
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartOpenBtn = document.getElementById("cart-open-btn");
const cartCloseBtn = document.getElementById("cart-close-btn");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const cartCheckoutBtn = document.getElementById("cart-checkout-btn");

function renderMenu() {
  const query = searchTerm.trim().toLowerCase();
  const filtered = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory || (item.categories && item.categories.includes(activeCategory));
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      (item.note && item.note.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  menuEmpty.hidden = filtered.length > 0;
  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <div class="menu-card">
        <div>
          <div class="menu-card-header">
            <h3>${item.name}</h3>
            <span class="price">${formatPrice(item.price)}</span>
          </div>
          ${item.note ? `<p class="note">${item.note}</p>` : ""}
        </div>
        ${
          item.price !== null
            ? `<button class="add-btn" data-name="${item.name}">+ Add to Order</button>`
            : ""
        }
      </div>
    `
    )
    .join("");

  menuGrid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.name));
  });
}

function addToCart(name) {
  const item = menuItems.find((i) => i.name === name);
  if (!item || item.price === null) return;
  const existing = cart.get(name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.set(name, { ...item, qty: 1 });
  }
  renderCart();
}

function updateQty(name, delta) {
  const existing = cart.get(name);
  if (!existing) return;
  existing.qty += delta;
  if (existing.qty <= 0) cart.delete(name);
  renderCart();
}

function renderCart() {
  let count = 0;
  let total = 0;
  cart.forEach((entry) => {
    count += entry.qty;
    total += entry.price * entry.qty;
  });

  cartCountEl.textContent = count;
  cartTotalEl.textContent = formatPrice(total);

  if (cart.size === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your order is empty. Add items from the menu.</p>';
    return;
  }

  cartItemsEl.innerHTML = Array.from(cart.values())
    .map(
      (entry) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${entry.name}</strong>
          <span>${formatPrice(entry.price * entry.qty)}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-action="dec" data-name="${entry.name}" aria-label="Decrease quantity">&minus;</button>
          <span>${entry.qty}</span>
          <button class="qty-btn" data-action="inc" data-name="${entry.name}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
    )
    .join("");

  cartItemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateQty(btn.dataset.name, btn.dataset.action === "inc" ? 1 : -1);
    });
  });
}

function toggleCart(open) {
  cartDrawer.classList.toggle("open", open);
  cartBackdrop.classList.toggle("open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
}

cartOpenBtn.addEventListener("click", () => toggleCart(true));
cartCloseBtn.addEventListener("click", () => toggleCart(false));
cartBackdrop.addEventListener("click", () => toggleCart(false));

cartCheckoutBtn.addEventListener("click", () => {
  if (cart.size === 0) return;
  const lines = ["Hi Brew & Barrel Okara! I'd like to order:"];
  let total = 0;
  cart.forEach((entry) => {
    const sub = entry.price * entry.qty;
    total += sub;
    lines.push(`- ${entry.qty}x ${entry.name} (${formatPrice(sub)})`);
  });
  lines.push(`Estimated Total: ${formatPrice(total)}`);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

menuSearch.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderMenu();
});

function renderReviews(lang = "en") {
  reviewsGrid.innerHTML = reviewsData
    .map(
      (r) => `
      <div class="review-card ${lang === "ur" ? "rtl" : ""}">
        <div>
          <div class="review-stars">${starSvg.repeat(5)}</div>
          <p>"${r[lang]}"</p>
        </div>
        <div class="review-author">— ${r.author}</div>
      </div>
    `
    )
    .join("");
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    langButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderReviews(btn.dataset.lang);
  });
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const text = `Hi Brew & Barrel Okara!\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  formStatus.textContent = `Opening WhatsApp to send your request, ${name}!`;
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();
renderCart();
renderReviews();

// ---------------------------------------------------------
// Full-page English / Urdu Language Switcher
// ---------------------------------------------------------
const siteTranslations = {
  en: {
    toggleBtn: "اردو",
    nav: ["Home", "Our Story", "Menu", "Gallery", "Reviews", "Visit Us"],
    eyebrow: "Okara's Specialty Coffee House & Kitchen",
    heroTitle: "Small-Batch Roasts.<br />Warm Barrel Vibes.",
    heroSubtitle: "Handcrafted espresso, frappes, matcha, smashed burgers, sizzling steaks, pasta, and fresh desserts on Okara Bypass Road.",
    heroExplore: "Explore Menu",
    heroWhatsApp: "Order on WhatsApp",
    aboutTitle: "Crafted for Okara",
    aboutP1: "Brew & Barrel started with a simple idea: bring specialty-grade coffee, hearty comfort food, fresh cakes and bakes, and a cozy modern hangout space to Okara.",
    aboutP2: "Whether you're catching up with friends over steaks and burgers, studying with a Spanish latte, or craving a slice of Red Velvet cake, our doors are open daily from 2:00 AM to 2:00 PM.",
    stats: ["62 Google Reviews", "Drinks & Dishes", "2 AM – 2 PM Daily"],
    menuTitle: "Our Menu",
    menuSub: 'All prices in PKR &middot; Tap <strong>+ Add</strong> to build a WhatsApp order',
    searchPlaceholder: "Search coffee, frappe, matcha, burger, steak, cake...",
    menuEmpty: "No menu items match your search.",
    categories: {
      "all": "All",
      "coffee-classics": "01 The Coffee Classics",
      "flavoured-affair": "02 The Flavoured Affair",
      "frappe-affair": "03 The Frappe Affair",
      "iced-edit": "04 The Iced Edit",
      "matcha-ritual": "05 The Matcha Ritual",
      "burger-society": "06 The Burger Society",
      "between-breads": "07 Between The Breads",
      "pasta-perfection": "08 Pasta Perfection",
      "sizzling-affair": "09 The Sizzling Affair",
      "crave-corner": "10 Crave Corner",
      "sweet-collection": "The Sweet Collection",
      "red-velvet-cake": "11 Red Velvet Cake",
      "three-milk-lotus": "12 Three Milk Lotus Cake",
      "nutella-cake": "13 Nutella Cake",
      "brownies": "14 Brownies",
      "cookies": "15 Cookies"
    },
    galleryTitle: "Inside Brew & Barrel",
    gallerySub: "Add your own photos in the <code>images/</code> folder to replace these cards",
    galleryCards: [
      ["Signature Espresso & Lattes", "Hot & iced specialty brews"],
      ["Frappes & Matcha Ritual", "Chilled blends & strawberry matcha"],
      ["Smashed Burgers & Steaks", "Kitchen favourites served hot"],
      ["Cakes, Brownies & Cookies", "Red Velvet, Three Milk Lotus & Nutella"]
    ],
    reviewsTitle: "Customer Reviews",
    reviewsSub: "4.7 / 5 based on 62 Google reviews",
    visitTitle: "Visit Brew & Barrel",
    addressLabel: "Address:",
    hoursLabel: "Hours:",
    hoursText: "Daily, 2:00 AM – 2:00 PM",
    phoneLabel: "Phone / WhatsApp:",
    emailLabel: "Email:",
    directionsBtn: "Get Directions",
    chatBtn: "Chat on WhatsApp",
    formTitle: "Reserve a Table via WhatsApp",
    namePlaceholder: "Your Name",
    phonePlaceholder: "Phone Number (e.g. 0322-8453467)",
    msgPlaceholder: "Table size, preferred time, or message...",
    formSubmit: "Send via WhatsApp",
    cartTitle: "Your Order",
    cartTotal: "Estimated Total",
    cartCheckout: "Order via WhatsApp",
    footerText: "Brew & Barrel Okara. All rights reserved."
  },
  ur: {
    toggleBtn: "EN",
    nav: ["ہوم", "ہماری کہانی", "مینو", "گیلری", "ریویوز", "ہم سے ملیں"],
    eyebrow: "اوکاڑہ کا اسپیشلٹی کافی ہاؤس اور کچن",
    heroTitle: "تازہ روسٹ کی گئی کافی۔<br />پرسکون اور خوبصورت ماحول۔",
    heroSubtitle: "اوکاڑہ بائی پاس روڈ پر بہترین ایسپریسو، فراپے، ماچا، اسمیشڈ برگر، سزلنگ اسٹیکس، پاستا اور تازہ ڈیزرٹس۔",
    heroExplore: "مینو دیکھیں",
    heroWhatsApp: "واٹس ایپ پر آرڈر کریں",
    aboutTitle: "اوکاڑہ کے لیے خاص",
    aboutP1: "بریو اینڈ بیرل کا آغاز ایک سادہ خیال سے ہوا: اوکاڑہ میں اسپیشلٹی کافی، لذیذ کھانے، تازہ کیکس اور دوستوں کے لیے ایک جدید و پرسکون جگہ فراہم کرنا۔",
    aboutP2: "چاہے آپ دوستوں کے ساتھ اسٹیکس اور برگر انجوائے کریں، اسپینش لیٹے کے ساتھ پڑھائی کریں یا ریڈ ویلوٹ کیک کھائیں، ہمارے دروازے روزانہ رات 2:00 بجے سے دوپہر 2:00 بجے تک کھلے ہیں۔",
    stats: ["62 گوگل ریویوز", "مشروبات اور کھانے", "روزانہ رات 2 تا دوپہر 2"],
    menuTitle: "ہمارا مینو",
    menuSub: "تمام قیمتیں پاکستانی روپے (PKR) میں ہیں &middot; واٹس ایپ آرڈر کے لیے آئٹم شامل کریں",
    searchPlaceholder: "کافی، فراپے، ماچا، برگر، اسٹیک یا کیک تلاش کریں...",
    menuEmpty: "آپ کی تلاش کے مطابق کوئی آئٹم نہیں ملا۔",
    categories: {
      "all": "سب",
      "coffee-classics": "01 کافی کلاسکس",
      "flavoured-affair": "02 فلیورڈ کافی",
      "frappe-affair": "03 فراپے",
      "iced-edit": "04 آئسڈ کافی",
      "matcha-ritual": "05 ماچا",
      "burger-society": "06 برگرز",
      "between-breads": "07 سینڈوچز",
      "pasta-perfection": "08 پاستا",
      "sizzling-affair": "09 اسٹیکس",
      "crave-corner": "10 اسنیکس اور ونگز",
      "sweet-collection": "میٹھا کلیکشن (کیکس)",
      "red-velvet-cake": "11 ریڈ ویلوٹ کیک",
      "three-milk-lotus": "12 تھری ملک لوٹس کیک",
      "nutella-cake": "13 نیوٹیلا کیک",
      "brownies": "14 براؤنیز",
      "cookies": "15 کوکیز"
    },
    galleryTitle: "بریو اینڈ بیرل کی جھلک",
    gallerySub: "اپنی اصل تصاویر <code>images/</code> فولڈر میں شامل کر کے یہ کارڈز تبدیل کریں",
    galleryCards: [
      ["خاص ایسپریسو اور لیٹے", "گرم اور ٹھنڈی اسپیشلٹی کافی"],
      ["فراپے اور ماچا", "چلڈ بلینڈز اور اسٹرابیری ماچا"],
      ["اسمیشڈ برگرز اور اسٹیکس", "گرما گرم کچن فیورٹس"],
      ["کیکس، براؤنیز اور کوکیز", "ریڈ ویلوٹ، لوٹس اور نیوٹیلا"]
    ],
    reviewsTitle: "کسٹمر ریویوز",
    reviewsSub: "62 گوگل ریویوز کی بنیاد پر 4.7 / 5",
    visitTitle: "بریو اینڈ بیرل تشریف لائیں",
    addressLabel: "پتہ:",
    hoursLabel: "اوقات کار:",
    hoursText: "روزانہ، رات 2:00 تا دوپہر 2:00 بجے",
    phoneLabel: "فون / واٹس ایپ:",
    emailLabel: "ای میل:",
    directionsBtn: "راستہ دیکھیں",
    chatBtn: "واٹس ایپ پر رابطہ کریں",
    formTitle: "واٹس ایپ کے ذریعے ٹیبل بک کریں",
    namePlaceholder: "آپ کا نام",
    phonePlaceholder: "فون نمبر (مثال: 0322-8453467)",
    msgPlaceholder: "افراد کی تعداد، وقت یا پیغام...",
    formSubmit: "واٹس ایپ پر بھیجیں",
    cartTitle: "آپ کا آرڈر",
    cartTotal: "اندازاً کل رقم",
    cartCheckout: "واٹس ایپ پر آرڈر بھیجیں",
    footerText: "بریو اینڈ بیرل اوکاڑہ۔ تمام حقوق محفوظ ہیں۔"
  }
};

function applySiteLanguage(lang) {
  const t = siteTranslations[lang] || siteTranslations.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

  const siteLangBtn = document.getElementById("site-lang-btn");
  if (siteLangBtn) siteLangBtn.textContent = t.toggleBtn;

  // Navbar
  document.querySelectorAll("#nav-links a").forEach((a, i) => {
    if (t.nav[i]) a.textContent = t.nav[i];
  });

  // Hero
  const eyebrow = document.querySelector(".eyebrow");
  const heroH1 = document.querySelector(".hero h1");
  const heroSub = document.querySelector(".hero .subtitle");
  const heroBtns = document.querySelectorAll(".hero-actions a");
  if (eyebrow) eyebrow.textContent = t.eyebrow;
  if (heroH1) heroH1.innerHTML = t.heroTitle;
  if (heroSub) heroSub.textContent = t.heroSubtitle;
  if (heroBtns[0]) heroBtns[0].textContent = t.heroExplore;
  if (heroBtns[1]) heroBtns[1].textContent = t.heroWhatsApp;

  // About
  const aboutH2 = document.querySelector("#about h2");
  const aboutPs = document.querySelectorAll("#about .about-grid > div > p");
  const statPs = document.querySelectorAll(".stat-card p");
  if (aboutH2) aboutH2.textContent = t.aboutTitle;
  if (aboutPs[0]) aboutPs[0].textContent = t.aboutP1;
  if (aboutPs[1]) aboutPs[1].textContent = t.aboutP2;
  statPs.forEach((p, i) => {
    if (t.stats[i]) p.textContent = t.stats[i];
  });

  // Menu
  const menuH2 = document.querySelector("#menu .section-header h2");
  const menuSub = document.querySelector("#menu .section-header p");
  if (menuH2) menuH2.textContent = t.menuTitle;
  if (menuSub) menuSub.innerHTML = t.menuSub;
  if (menuSearch) menuSearch.placeholder = t.searchPlaceholder;
  if (menuEmpty) menuEmpty.textContent = t.menuEmpty;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const label = t.categories[btn.dataset.category];
    if (label) btn.textContent = label;
  });

  // Gallery
  const galH2 = document.querySelector("#gallery .section-header h2");
  const galSub = document.querySelector("#gallery .section-header p");
  if (galH2) galH2.textContent = t.galleryTitle;
  if (galSub) galSub.innerHTML = t.gallerySub;
  document.querySelectorAll(".gallery-card").forEach((card, i) => {
    if (t.galleryCards[i]) {
      card.querySelector("h3").textContent = t.galleryCards[i][0];
      card.querySelector("p").textContent = t.galleryCards[i][1];
    }
  });

  // Reviews (sync with review lang toggle)
  const revH2 = document.querySelector("#reviews .section-header h2");
  if (revH2) revH2.textContent = t.reviewsTitle;
  const revSub = document.querySelector("#reviews .section-header p");
  if (revSub) {
    const stars = revSub.querySelector(".stars-inline");
    if (stars) {
      revSub.innerHTML = "";
      revSub.appendChild(stars);
      revSub.append(" " + t.reviewsSub);
    }
  }
  if (typeof renderReviews === "function") {
    renderReviews(lang);
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
  }

  // Visit & Form
  const visitH2 = document.querySelector("#visit h2");
  if (visitH2) visitH2.textContent = t.visitTitle;
  const infoRows = document.querySelectorAll(".visit-info .info-row span");
  if (infoRows[0]) infoRows[0].innerHTML = `<strong>${t.addressLabel}</strong> RGM2+4RQ East Side, Okara Bypass Rd, Okara, Pakistan`;
  if (infoRows[1]) infoRows[1].innerHTML = `<strong>${t.hoursLabel}</strong> ${t.hoursText}`;
  if (infoRows[2]) infoRows[2].innerHTML = `<strong>${t.phoneLabel}</strong> <a href="tel:+923228453467" class="accent-link">+92 322 8453467</a>`;
  if (infoRows[3]) infoRows[3].innerHTML = `<strong>${t.emailLabel}</strong> hello@brewandbarrel.pk`;

  const visitBtns = document.querySelectorAll(".visit-actions a");
  if (visitBtns[0]) visitBtns[0].textContent = t.directionsBtn;
  if (visitBtns[1]) visitBtns[1].textContent = t.chatBtn;

  const formH3 = document.querySelector("#contact-form h3");
  const nameInput = document.getElementById("name");
  const phoneInput = document.getElementById("phone");
  const msgInput = document.getElementById("message");
  const formBtn = document.querySelector("#contact-form button[type='submit']");
  if (formH3) formH3.textContent = t.formTitle;
  if (nameInput) nameInput.placeholder = t.namePlaceholder;
  if (phoneInput) phoneInput.placeholder = t.phonePlaceholder;
  if (msgInput) msgInput.placeholder = t.msgPlaceholder;
  if (formBtn) formBtn.textContent = t.formSubmit;

  // Cart Drawer
  const cartH3 = document.querySelector(".cart-header h3");
  const cartTotalSpan = document.querySelector(".cart-total-row span");
  if (cartH3) cartH3.textContent = t.cartTitle;
  if (cartTotalSpan) cartTotalSpan.textContent = t.cartTotal;
  if (cartCheckoutBtn) cartCheckoutBtn.textContent = t.cartCheckout;

  // Footer
  const footerP = document.querySelector(".footer-content p");
  if (footerP) footerP.innerHTML = `&copy; <span id="year">${new Date().getFullYear()}</span> ${t.footerText}`;

  localStorage.setItem("bnb-lang", lang);
}

const siteLangBtn = document.getElementById("site-lang-btn");
if (siteLangBtn) {
  siteLangBtn.addEventListener("click", () => {
    const next = document.documentElement.lang === "ur" ? "en" : "ur";
    applySiteLanguage(next);
  });
}

applySiteLanguage(localStorage.getItem("bnb-lang") || "en");
