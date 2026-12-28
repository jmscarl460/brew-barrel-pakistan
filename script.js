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

  // The Sweet Collection (11 Red Velvet, 12 Three Milk Lotus, 13 Nutella Cake)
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

const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartOpenBtn = document.getElementById("cart-open-btn");
const cartCloseBtn = document.getElementById("cart-close-btn");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const cartCheckoutBtn = document.getElementById("cart-checkout-btn");

function renderMenu() {
  if (!menuGrid) return;
  const query = searchTerm.trim().toLowerCase();
  const filtered = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "all" ||
      item.category === activeCategory ||
      (item.categories && item.categories.includes(activeCategory));
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      (item.note && item.note.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  if (menuEmpty) menuEmpty.hidden = filtered.length > 0;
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
            ? `<button class="add-btn" type="button" data-name="${item.name}">+ Add to Order</button>`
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

  if (cartCountEl) cartCountEl.textContent = count;
  if (cartTotalEl) cartTotalEl.textContent = formatPrice(total);
  if (!cartItemsEl) return;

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
          <button class="qty-btn" type="button" data-action="dec" data-name="${entry.name}" aria-label="Decrease quantity">&minus;</button>
          <span>${entry.qty}</span>
          <button class="qty-btn" type="button" data-action="inc" data-name="${entry.name}" aria-label="Increase quantity">+</button>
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
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.toggle("open", open);
  cartBackdrop.classList.toggle("open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
}

if (cartOpenBtn) cartOpenBtn.addEventListener("click", () => toggleCart(true));
if (cartCloseBtn) cartCloseBtn.addEventListener("click", () => toggleCart(false));
if (cartBackdrop) cartBackdrop.addEventListener("click", () => toggleCart(false));

if (cartCheckoutBtn) {
  cartCheckoutBtn.addEventListener("click", () => {
    if (cart.size === 0) return;
    const lines = ["Hi Brew & Barrel Okara! I'd like to order:"];
    let total = 0;
    cart.forEach((entry) => {
      const sub = entry.price * entry.qty;
      total += sub;
      lines.push(`- ${entry.qty}x ${entry.name} (${formatPrice(sub)})`);
    });
    const paymentEl = document.getElementById("payment-method");
    const paymentMethod = paymentEl ? paymentEl.value : "Cash on Delivery";
    lines.push(`Payment Method: ${paymentMethod}`);
    const payAccount = document.getElementById("payment-account")?.value.trim();
    const payRef = document.getElementById("payment-ref")?.value.trim();
    if (paymentMethod !== "Cash on Delivery") {
      if (payAccount) lines.push(`Account / Sender: ${payAccount}`);
      if (payRef) lines.push(`Transaction ID / Ref: ${payRef}`);
    }
    lines.push(`Estimated Total: ${formatPrice(total)}`);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join(String.fromCharCode(10)))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

if (menuSearch) {
  menuSearch.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderMenu();
  });
}

function renderReviews(lang = "en") {
  if (!reviewsGrid) return;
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

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
    const text = `Hi Brew & Barrel Okara!\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    if (formStatus) formStatus.textContent = `Opening WhatsApp to send your request, ${name}!`;
    contactForm.reset();
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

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
    gallerySub: "Freshly brewed coffee, signature bites & cozy moments in Okara",
    galleryCards: [
      ["Hot & Iced Lattes", "Fresh latte art & chilled Brew & Barrel cups"],
      ["Signature Latte Art", "Hand-poured espresso served warm on wooden trays"],
      ["Burgers & Fries", "Wrapped fresh with crispy fries & signature dip"],
      ["Sandwiches, Peri Bites & Coffee", "Club sandwiches, peri peri bites & cozy lattes"]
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
    paymentLabel: "Payment Method",
    paymentOptions: {
      "Cash on Delivery": "Cash on Delivery (COD)",
      "JazzCash": "JazzCash",
      "EasyPaisa": "EasyPaisa",
      "SadaPay": "SadaPay",
      "NayaPay": "NayaPay",
      "Bank Transfer": "Bank Transfer",
      "PayPal": "PayPal"
    },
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
    gallerySub: "اوکاڑہ میں تازہ کافی، لذیذ کھانے اور پرسکون لمحات",
    galleryCards: [
      ["گرم اور ٹھنڈی لیٹے", "تازہ لیٹے آرٹ اور چلڈ بریو اینڈ بیرل کپس"],
      ["اسپیشل لیٹے آرٹ", "لکڑی کی ٹرے پر گرم ایسپریسو"],
      ["برگرز اور فرائز", "کرسپی فرائز اور خاص ساس کے ساتھ"],
      ["سینڈوچز، پیری بائٹس اور کافی", "کلب سینڈوچز، پیری پیری بائٹس اور لیٹے"]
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
    paymentLabel: "ادائیگی کا طریقہ",
    paymentOptions: {
      "Cash on Delivery": "کیش آن ڈیلیوری (COD)",
      "JazzCash": "جاز کیش (JazzCash)",
      "EasyPaisa": "ایزی پیسہ (EasyPaisa)",
      "SadaPay": "سادہ پے (SadaPay)",
      "NayaPay": "نیا پے (NayaPay)",
      "Bank Transfer": "بینک ٹرانسفر",
      "PayPal": "پے پال (PayPal)"
    },
    cartTotal: "اندازاً کل رقم",
    cartCheckout: "واٹس ایپ پر آرڈر بھیجیں",
    footerText: "بریو اینڈ بیرل اوکاڑہ۔ تمام حقوق محفوظ ہیں۔"
  }
};

let currentSiteLang = "en";
try {
  if (localStorage.getItem("bnb-lang") === "ur") currentSiteLang = "ur";
} catch (e) {}

function setText(selector, value, isHtml = false) {
  const el = document.querySelector(selector);
  if (!el) return;
  if (isHtml) el.innerHTML = value;
  else el.textContent = value;
}

function applySiteLanguage(lang) {
  currentSiteLang = lang === "ur" ? "ur" : "en";
  const t = siteTranslations[currentSiteLang];

  document.documentElement.lang = currentSiteLang;
  document.documentElement.dir = currentSiteLang === "ur" ? "rtl" : "ltr";

  setText("#site-lang-btn", t.toggleBtn);

  document.querySelectorAll("#nav-links a").forEach((a, i) => {
    if (t.nav[i]) a.textContent = t.nav[i];
  });

  setText(".eyebrow", t.eyebrow);
  setText(".hero h1", t.heroTitle, true);
  setText(".hero .subtitle", t.heroSubtitle);

  const heroBtns = document.querySelectorAll(".hero-actions a");
  if (heroBtns[0]) heroBtns[0].textContent = t.heroExplore;
  if (heroBtns[1]) heroBtns[1].textContent = t.heroWhatsApp;

  setText("#about h2", t.aboutTitle);
  const aboutPs = document.querySelectorAll("#about .about-grid > div > p");
  if (aboutPs[0]) aboutPs[0].textContent = t.aboutP1;
  if (aboutPs[1]) aboutPs[1].textContent = t.aboutP2;
  document.querySelectorAll(".stat-card p").forEach((p, i) => {
    if (t.stats[i]) p.textContent = t.stats[i];
  });

  setText("#menu .section-header h2", t.menuTitle);
  setText("#menu .section-header p", t.menuSub, true);
  if (menuSearch) menuSearch.placeholder = t.searchPlaceholder;
  setText("#menu-empty", t.menuEmpty);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const label = t.categories[btn.dataset.category];
    if (label) btn.textContent = label;
  });

  setText("#gallery .section-header h2", t.galleryTitle);
  setText("#gallery .section-header p", t.gallerySub, true);
  document.querySelectorAll(".gallery-card").forEach((card, i) => {
    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    if (t.galleryCards[i]) {
      if (h3) h3.textContent = t.galleryCards[i][0];
      if (p) p.textContent = t.galleryCards[i][1];
    }
  });

  setText("#reviews .section-header h2", t.reviewsTitle);
  const revSub = document.querySelector("#reviews .section-header p");
  if (revSub) {
    const stars = revSub.querySelector(".stars-inline");
    if (stars) {
      const starsClone = stars.cloneNode(true);
      revSub.textContent = "";
      revSub.appendChild(starsClone);
      revSub.append(" " + t.reviewsSub);
    }
  }
  renderReviews(currentSiteLang);
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === currentSiteLang);
  });

  setText("#visit h2", t.visitTitle);
  const infoRows = document.querySelectorAll(".visit-info .info-row span");
  if (infoRows[0]) infoRows[0].innerHTML = `<strong>${t.addressLabel}</strong> RGM2+4RQ East Side, Okara Bypass Rd, Okara, Pakistan`;
  if (infoRows[1]) infoRows[1].innerHTML = `<strong>${t.hoursLabel}</strong> ${t.hoursText}`;
  if (infoRows[2]) infoRows[2].innerHTML = `<strong>${t.phoneLabel}</strong> <a href="tel:+923228453467" class="accent-link">+92 322 8453467</a>`;
  if (infoRows[3]) infoRows[3].innerHTML = `<strong>${t.emailLabel}</strong> hello@brewandbarrel.pk`;

  const visitBtns = document.querySelectorAll(".visit-actions a");
  if (visitBtns[0]) visitBtns[0].textContent = t.directionsBtn;
  if (visitBtns[1]) visitBtns[1].textContent = t.chatBtn;

  setText("#contact-form h3", t.formTitle);
  const nameInput = document.getElementById("name");
  const phoneInput = document.getElementById("phone");
  const msgInput = document.getElementById("message");
  if (nameInput) nameInput.placeholder = t.namePlaceholder;
  if (phoneInput) phoneInput.placeholder = t.phonePlaceholder;
  if (msgInput) msgInput.placeholder = t.msgPlaceholder;
  setText("#contact-form button[type='submit']", t.formSubmit);

  setText(".cart-header h3", t.cartTitle);
  setText("#payment-label", t.paymentLabel);
  document.querySelectorAll("#payment-method option").forEach((opt) => {
    if (t.paymentOptions && t.paymentOptions[opt.value]) {
      opt.textContent = t.paymentOptions[opt.value];
    }
  });
  setText(".cart-total-row span", t.cartTotal);
  setText("#cart-checkout-btn", t.cartCheckout);

  setText(".footer-content p", `&copy; <span id="year">${new Date().getFullYear()}</span> ${t.footerText}`, true);

  try {
    localStorage.setItem("bnb-lang", currentSiteLang);
  } catch (e) {}
}

function initSiteLanguage() {
  const btn = document.getElementById("site-lang-btn");
  if (btn && !btn.dataset.bound) {
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      applySiteLanguage(currentSiteLang === "ur" ? "en" : "ur");
    });
  }
  applySiteLanguage(currentSiteLang);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSiteLanguage);
} else {
  initSiteLanguage();
}

// Dynamic Payment Method Details (Separate Receiving Accounts)
const paymentMethodInfo = {
  "JazzCash": {
    receiverTitle: "JazzCash Account · Brew & Barrel",
    receiverValue: "0300-0000001",
    payUrl: "",
    hintEn: "Copy the JazzCash number below, send the exact total, then paste your Transaction ID.",
    hintUr: "نیچے دیا گیا جاز کیش نمبر کاپی کریں، رقم بھیجیں اور ٹرانزیکشن آئی ڈی درج کریں۔",
    accountEn: "Your JazzCash Number",
    accountUr: "آپ کا جاز کیش نمبر",
    placeholderEn: "e.g. 0300-1234567",
    placeholderUr: "مثال: 0300-1234567"
  },
  "EasyPaisa": {
    receiverTitle: "EasyPaisa Account · Brew & Barrel",
    receiverValue: "0345-0000002",
    payUrl: "",
    hintEn: "Copy the EasyPaisa number below, send the exact total, then paste your Transaction ID.",
    hintUr: "نیچے دیا گیا ایزی پیسہ نمبر کاپی کریں، رقم بھیجیں اور ٹرانزیکشن آئی ڈی درج کریں۔",
    accountEn: "Your EasyPaisa Number",
    accountUr: "آپ کا ایزی پیسہ نمبر",
    placeholderEn: "e.g. 0345-1234567",
    placeholderUr: "مثال: 0345-1234567"
  },
  "SadaPay": {
    receiverTitle: "SadaPay Account · Brew & Barrel",
    receiverValue: "0301-0000003",
    payUrl: "",
    hintEn: "Copy the SadaPay number below, send the exact total, then paste your Transaction ID.",
    hintUr: "نیچے دیا گیا سادہ پے نمبر کاپی کریں، رقم بھیجیں اور ٹرانزیکشن آئی ڈی درج کریں۔",
    accountEn: "Your SadaPay Number",
    accountUr: "آپ کا سادہ پے نمبر",
    placeholderEn: "e.g. 0301-1234567",
    placeholderUr: "مثال: 0301-1234567"
  },
  "NayaPay": {
    receiverTitle: "NayaPay Tag · Brew & Barrel",
    receiverValue: "brewandbarrel@nayapay",
    payUrl: "",
    hintEn: "Copy the NayaPay tag below, send the exact total, then paste your Transaction ID.",
    hintUr: "نیچے دیا گیا نیا پے آئی ڈی کاپی کریں، رقم بھیجیں اور ٹرانزیکشن آئی ڈی درج کریں۔",
    accountEn: "Your NayaPay ID / Number",
    accountUr: "آپ کا نیا پے آئی ڈی / نمبر",
    placeholderEn: "e.g. name@nayapay",
    placeholderUr: "مثال: name@nayapay"
  },
  "Bank Transfer": {
    receiverTitle: "Bank Name · Account Title: Brew & Barrel",
    receiverValue: "PK00XXXX0000000000000000",
    payUrl: "",
    hintEn: "Copy the IBAN below, transfer the total from your banking app, then enter your reference.",
    hintUr: "نیچے دیا گیا IBAN کاپی کریں، بینک ایپ سے رقم بھیجیں اور ریفرنس درج کریں۔",
    accountEn: "Sender Account Title / Bank",
    accountUr: "بھیجنے والے کا اکاؤنٹ نام / بینک",
    placeholderEn: "e.g. Ali Khan - HBL",
    placeholderUr: "مثال: علی خان - HBL"
  },
  "PayPal": {
    receiverTitle: "PayPal Account · Brew & Barrel",
    receiverValue: "your-email@example.com",
    payUrl: "https://paypal.me/yourusername",
    hintEn: "Tap Pay Directly with PayPal below (or copy the email), then enter your Transaction ID.",
    hintUr: "پے پال کے ذریعے براہِ راست ادائیگی کریں یا ای میل کاپی کریں، پھر ٹرانزیکشن آئی ڈی درج کریں۔",
    accountEn: "Your PayPal Email",
    accountUr: "آپ کا پے پال ای میل",
    placeholderEn: "e.g. you@gmail.com",
    placeholderUr: "مثال: you@gmail.com"
  }
};

function updatePaymentDetailsUI() {
  const select = document.getElementById("payment-method");
  const wrap = document.getElementById("payment-details-wrap");
  const hint = document.getElementById("payment-hint");
  const recTitle = document.getElementById("receiver-title");
  const recValue = document.getElementById("receiver-value");
  const copyBtn = document.getElementById("copy-account-btn");
  const payBtn = document.getElementById("direct-pay-btn");
  const accLabel = document.getElementById("payment-account-label");
  const accInput = document.getElementById("payment-account");
  const refLabel = document.getElementById("payment-ref-label");
  const refInput = document.getElementById("payment-ref");
  if (!select || !wrap) return;

  const info = paymentMethodInfo[select.value];
  const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";

  if (!info) {
    wrap.hidden = true;
    return;
  }

  wrap.hidden = false;
  if (hint) hint.textContent = isUr ? info.hintUr : info.hintEn;
  if (recTitle) recTitle.textContent = info.receiverTitle;
  if (recValue) recValue.textContent = info.receiverValue;
  if (copyBtn) {
    const label = copyBtn.querySelector(".copy-label"); if (label) label.textContent = isUr ? "کاپی" : "Copy";
    copyBtn.classList.remove("copied");
  }
  if (payBtn) {
    if (info.payUrl) {
      payBtn.hidden = false;
      payBtn.href = info.payUrl;
      payBtn.textContent = isUr ? `${select.value} سے ادائیگی کریں` : `Pay Directly via ${select.value}`;
    } else {
      payBtn.hidden = true;
      payBtn.href = "#";
    }
  }
  if (accLabel) accLabel.textContent = isUr ? info.accountUr : info.accountEn;
  if (accInput) accInput.placeholder = isUr ? info.placeholderUr : info.placeholderEn;
  if (refLabel) refLabel.textContent = isUr ? "ٹرانزیکشن آئی ڈی / ریفرنس" : "Transaction ID / Reference";
  if (refInput) refInput.placeholder = isUr ? "ادائیگی کے بعد Txn ID درج کریں" : "Enter Txn ID after sending";
}

const copyAccountBtn = document.getElementById("copy-account-btn");
if (copyAccountBtn) {
  copyAccountBtn.addEventListener("click", async () => {
    const recValue = document.getElementById("receiver-value");
    if (!recValue) return;
    const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";
    try {
      await navigator.clipboard.writeText(recValue.textContent.trim());
      const label = copyAccountBtn.querySelector(".copy-label"); if (label) label.textContent = isUr ? "کاپی ہوگیا!" : "Copied!";
      copyAccountBtn.classList.add("copied");
      setTimeout(() => {
        const resetLabel = copyAccountBtn.querySelector(".copy-label"); if (resetLabel) resetLabel.textContent = isUr ? "کاپی" : "Copy";
        copyAccountBtn.classList.remove("copied");
      }, 1800);
    } catch (e) {
      prompt(isUr ? "یہ نمبر کاپی کریں:" : "Copy this account:", recValue.textContent.trim());
    }
  });
}

const paymentSelectEl = document.getElementById("payment-method");
if (paymentSelectEl) {
  paymentSelectEl.addEventListener("change", updatePaymentDetailsUI);
  updatePaymentDetailsUI();
}

// ---------------------------------------------------------
// Extra Features: Cart Persistence, Toast, Live Status, Lightbox, Order Details
// ---------------------------------------------------------
function saveCart() {
  try {
    localStorage.setItem("bnb-cart", JSON.stringify(Array.from(cart.entries())));
  } catch (e) {}
}

function loadCart() {
  try {
    const raw = localStorage.getItem("bnb-cart");
    if (!raw) return;
    const entries = JSON.parse(raw);
    if (Array.isArray(entries)) {
      entries.forEach(([k, v]) => {
        if (v && typeof v.price === "number" && v.qty > 0) cart.set(k, v);
      });
      renderCart();
    }
  } catch (e) {}
}

function showToast(msg) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 250);
  }, 2200);
}

function bounceCartBadge() {
  if (!cartCountEl) return;
  cartCountEl.classList.remove("bounce");
  void cartCountEl.offsetWidth;
  cartCountEl.classList.add("bounce");
}

// Wrap addToCart & updateQty to save + toast
const _origAddToCart = addToCart;
addToCart = function(name) {
  _origAddToCart(name);
  saveCart();
  bounceCartBadge();
  const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";
  showToast(isUr ? `${name} آرڈر میں شامل ہو گیا` : `Added ${name} to order`);
};

const _origUpdateQty = updateQty;
updateQty = function(name, delta) {
  _origUpdateQty(name, delta);
  saveCart();
};

// Live Open Now / Closed Badge (PKT: UTC+5, open 2:00 AM - 2:00 PM)
function updateStoreStatus() {
  const el = document.getElementById("store-status");
  if (!el) return;
  const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";

  // Show checking text briefly before applying live PKT status
  el.textContent = isUr ? "چیک کیا جا رہا ہے..." : "Checking...";

  const now = new Date();
  const pktHour = (now.getUTCHours() + 5) % 24;
  const isOpen = pktHour >= 2 && pktHour < 14;
  el.classList.toggle("open", isOpen);
  el.classList.toggle("closed", !isOpen);
  el.textContent = isOpen
    ? (isUr ? "ابھی کھلا ہے" : "Open Now")
    : (isUr ? "بند ہے · رات 2 بجے" : "Closed · 2 AM");
}

// Order Type field toggle (hide address for Pickup / Dine-in)
function updateOrderTypeUI() {
  const typeEl = document.getElementById("order-type");
  const addrEl = document.getElementById("cust-address");
  const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";
  if (!typeEl || !addrEl) return;
  const isDelivery = typeEl.value === "Delivery";
  addrEl.hidden = !isDelivery;
  addrEl.placeholder = isUr ? "ڈیلیوری پتہ (علاقہ / گلی / گھر)" : "Delivery Address (Area / Street / House)";

  const typeLabel = document.getElementById("order-type-label");
  if (typeLabel) typeLabel.textContent = isUr ? "آرڈر کی قسم" : "Order Type";
  const nameEl = document.getElementById("cust-name");
  if (nameEl) nameEl.placeholder = isUr ? "آپ کا نام" : "Your Name";
  const phoneEl = document.getElementById("cust-phone");
  if (phoneEl) phoneEl.placeholder = isUr ? "فون نمبر (مثال: 0322-8453467)" : "Phone Number (e.g. 0322-8453467)";
  const notesEl = document.getElementById("order-notes");
  if (notesEl) notesEl.placeholder = isUr ? "خاص ہدایات (کم چینی، زیادہ برف وغیرہ)" : "Special instructions (less sugar, extra ice, etc.)";

  const optMap = isUr
    ? { "Delivery": "ڈیلیوری (Delivery)", "Pickup": "پک اپ (Pickup)", "Dine-in": "ڈائن اِن (Dine-in)" }
    : { "Delivery": "Delivery", "Pickup": "Pickup", "Dine-in": "Dine-in" };
  typeEl.querySelectorAll("option").forEach((opt) => {
    if (optMap[opt.value]) opt.textContent = optMap[opt.value];
  });
}

const orderTypeSelect = document.getElementById("order-type");
if (orderTypeSelect) {
  orderTypeSelect.addEventListener("change", updateOrderTypeUI);
}

// Gallery Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    const h3 = card.querySelector("h3");
    if (!img || !lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCaption) lightboxCaption.textContent = h3 ? h3.textContent : "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Hook into language switch
if (typeof applySiteLanguage === "function") {
  const _origApplyLang = applySiteLanguage;
  applySiteLanguage = function(lang) {
    _origApplyLang(lang);
    updateStoreStatus();
    updateOrderTypeUI();
  };
}

// Update WhatsApp checkout to include Order Type, Name, Phone, Address & Notes
if (cartCheckoutBtn) {
  const newBtn = cartCheckoutBtn.cloneNode(true);
  cartCheckoutBtn.parentNode.replaceChild(newBtn, cartCheckoutBtn);
  newBtn.addEventListener("click", () => {
    if (cart.size === 0) return;
    const lines = ["Hi Brew & Barrel Okara! I'd like to order:"];
    let total = 0;
    cart.forEach((entry) => {
      const sub = entry.price * entry.qty;
      total += sub;
      lines.push(`- ${entry.qty}x ${entry.name} (${formatPrice(sub)})`);
    });
    const orderType = document.getElementById("order-type")?.value || "Delivery";
    const custName = document.getElementById("cust-name")?.value.trim();
    const custPhone = document.getElementById("cust-phone")?.value.trim();
    const custAddr = document.getElementById("cust-address")?.value.trim();
    const orderNotes = document.getElementById("order-notes")?.value.trim();
    const paymentMethod = document.getElementById("payment-method")?.value || "Cash on Delivery";
    const payAccount = document.getElementById("payment-account")?.value.trim();
    const payRef = document.getElementById("payment-ref")?.value.trim();

    lines.push("");
    lines.push(`Order Type: ${orderType}`);
    if (custName) lines.push(`Name: ${custName}`);
    if (custPhone) lines.push(`Phone: ${custPhone}`);
    if (orderType === "Delivery" && custAddr) lines.push(`Address: ${custAddr}`);
    if (orderNotes) lines.push(`Notes: ${orderNotes}`);
    lines.push(`Payment Method: ${paymentMethod}`);
    if (paymentMethod !== "Cash on Delivery") {
      if (payAccount) lines.push(`Account / Sender: ${payAccount}`);
      if (payRef) lines.push(`Transaction ID / Ref: ${payRef}`);
    }
    lines.push(`Estimated Total: ${formatPrice(total)}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join(String.fromCharCode(10)))}`, "_blank", "noopener,noreferrer");
  });
}

// Initialize on load
loadCart();
updateStoreStatus();
updateOrderTypeUI();
setInterval(updateStoreStatus, 60000);

/* Enhanced Commerce Pack */
const DELIVERY_FEE = 150;
const FREE_DELIVERY_THRESHOLD = 2000;
const PROMO_CODES = {
  "BREW10": { type: "percent", value: 10, labelEn: "10% off (BREW10)", labelUr: "10% رعایت (BREW10)" },
  "FIRST50": { type: "flat", value: 50, labelEn: "PKR 50 off (FIRST50)", labelUr: "50 روپے رعایت (FIRST50)" }
};

let activePromo = null;

function getCartSubtotal() {
  let sum = 0;
  if (typeof cart !== "undefined") {
    cart.forEach((entry) => { sum += entry.price * entry.qty; });
  }
  return sum;
}

function getDeliveryFee(subtotal) {
  const orderType = document.getElementById("order-type")?.value || "Delivery";
  if (subtotal === 0 || orderType !== "Delivery") return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}

function getDiscountAmount(subtotal) {
  if (!activePromo || subtotal === 0) return 0;
  if (activePromo.type === "percent") return Math.round((subtotal * activePromo.value) / 100);
  return Math.min(subtotal, activePromo.value);
}

function updateCartTotalsUI() {
  const subtotal = getCartSubtotal();
  const fee = getDeliveryFee(subtotal);
  const discount = getDiscountAmount(subtotal);
  const grandTotal = Math.max(0, subtotal - discount + fee);
  const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";

  const feeLabel = document.getElementById("delivery-fee-label");
  const feeVal = document.getElementById("delivery-fee-val");
  if (feeLabel) feeLabel.textContent = isUr ? "ڈیلیوری چارجز" : "Delivery Fee";
  if (feeVal) feeVal.textContent = fee === 0 ? (isUr ? "مفت" : "Free") : `PKR ${fee}`;

  const discRow = document.getElementById("discount-row");
  const discLabel = document.getElementById("discount-label");
  const discVal = document.getElementById("discount-val");
  if (discRow) discRow.hidden = discount === 0;
  if (discLabel && activePromo) discLabel.textContent = isUr ? activePromo.labelUr : activePromo.labelEn;
  if (discVal) discVal.textContent = `-PKR ${discount}`;

  const totalEl = document.getElementById("cart-total");
  if (totalEl && typeof formatPrice === "function") {
    totalEl.textContent = formatPrice(grandTotal);
  }
}

// Re-hook renderCart if present so breakdown stays synced
if (typeof renderCart === "function") {
  const _origRenderCartV2 = renderCart;
  renderCart = function() {
    _origRenderCartV2();
    updateCartTotalsUI();
  };
}

// Promo Code button
const applyPromoBtn = document.getElementById("apply-promo-btn");
if (applyPromoBtn) {
  applyPromoBtn.addEventListener("click", () => {
    const input = document.getElementById("promo-input");
    const msg = document.getElementById("promo-msg");
    const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";
    const code = (input?.value || "").trim().toUpperCase();
    if (!code) {
      activePromo = null;
      if (msg) { msg.textContent = ""; msg.className = "promo-msg"; }
      updateCartTotalsUI();
      return;
    }
    if (PROMO_CODES[code]) {
      activePromo = PROMO_CODES[code];
      if (msg) {
        msg.textContent = isUr ? `کوڈ لاگو ہو گیا: ${activePromo.labelUr}` : `Applied: ${activePromo.labelEn}`;
        msg.className = "promo-msg ok";
      }
    } else {
      activePromo = null;
      if (msg) {
        msg.textContent = isUr ? "غلط پرومو کوڈ۔" : "Invalid promo code.";
        msg.className = "promo-msg err";
      }
    }
    updateCartTotalsUI();
  });
}

// Clear Cart button
const clearCartBtn = document.getElementById("clear-cart-btn");
if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    if (typeof cart === "undefined" || cart.size === 0) return;
    const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";
    if (!confirm(isUr ? "کیا آپ کارٹ خالی کرنا چاہتے ہیں؟" : "Clear all items from your order?")) return;
    cart.clear();
    activePromo = null;
    if (typeof saveCart === "function") saveCart();
    if (typeof renderCart === "function") renderCart();
    if (typeof showToast === "function") showToast(isUr ? "کارٹ خالی ہو گیا" : "Cart cleared");
  });
}

// Re-order Last Order
const reorderBtn = document.getElementById("reorder-btn");
function refreshReorderBtn() {
  if (!reorderBtn) return;
  try {
    const last = localStorage.getItem("bnb-last-order");
    reorderBtn.hidden = !last;
  } catch (e) {
    reorderBtn.hidden = true;
  }
}
if (reorderBtn) {
  reorderBtn.addEventListener("click", () => {
    try {
      const entries = JSON.parse(localStorage.getItem("bnb-last-order") || "[]");
      if (!Array.isArray(entries) || entries.length === 0) return;
      cart.clear();
      entries.forEach(([k, v]) => {
        if (v && typeof v.price === "number" && v.qty > 0) cart.set(k, v);
      });
      if (typeof saveCart === "function") saveCart();
      if (typeof renderCart === "function") renderCart();
      const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";
      if (typeof showToast === "function") showToast(isUr ? "پچھلا آرڈر دوبارہ شامل ہو گیا" : "Last order loaded!");
    } catch (e) {}
  });
}
refreshReorderBtn();

// Update totals when Order Type changes
const orderTypeElV2 = document.getElementById("order-type");
if (orderTypeElV2) {
  orderTypeElV2.addEventListener("change", updateCartTotalsUI);
}

// Final WhatsApp Checkout (with Order ID, Delivery Fee, Discount & Last-Order save)
const checkoutBtnV2 = document.getElementById("cart-checkout-btn");
if (checkoutBtnV2) {
  const freshBtn = checkoutBtnV2.cloneNode(true);
  checkoutBtnV2.parentNode.replaceChild(freshBtn, checkoutBtnV2);
  freshBtn.addEventListener("click", () => {
    if (typeof cart === "undefined" || cart.size === 0) return;
    const orderId = "BB-" + Math.floor(1000 + Math.random() * 9000);
    const lines = [`Hi Brew & Barrel Okara! Order #${orderId}:`];
    cart.forEach((entry) => {
      lines.push(`- ${entry.qty}x ${entry.name} (${formatPrice(entry.price * entry.qty)})`);
    });

    const subtotal = getCartSubtotal();
    const fee = getDeliveryFee(subtotal);
    const discount = getDiscountAmount(subtotal);
    const grandTotal = Math.max(0, subtotal - discount + fee);

    const orderType = document.getElementById("order-type")?.value || "Delivery";
    const custName = document.getElementById("cust-name")?.value.trim();
    const custPhone = document.getElementById("cust-phone")?.value.trim();
    const custAddr = document.getElementById("cust-address")?.value.trim();
    const orderNotes = document.getElementById("order-notes")?.value.trim();
    const paymentMethod = document.getElementById("payment-method")?.value || "Cash on Delivery";
    const payAccount = document.getElementById("payment-account")?.value.trim();
    const payRef = document.getElementById("payment-ref")?.value.trim();

    lines.push("");
    lines.push(`Order Type: ${orderType}`);
    if (custName) lines.push(`Name: ${custName}`);
    if (custPhone) lines.push(`Phone: ${custPhone}`);
    if (orderType === "Delivery" && custAddr) lines.push(`Address: ${custAddr}`);
    if (orderNotes) lines.push(`Notes: ${orderNotes}`);
    lines.push(`Payment Method: ${paymentMethod}`);
    if (paymentMethod !== "Cash on Delivery") {
      if (payAccount) lines.push(`Account / Sender: ${payAccount}`);
      if (payRef) lines.push(`Transaction ID / Ref: ${payRef}`);
    }
    lines.push(`Subtotal: ${formatPrice(subtotal)}`);
    if (discount > 0) lines.push(`Discount: -${formatPrice(discount)}`);
    lines.push(`Delivery Fee: ${fee === 0 ? "Free" : formatPrice(fee)}`);
    lines.push(`Grand Total: ${formatPrice(grandTotal)}`);

    try {
      localStorage.setItem("bnb-last-order", JSON.stringify(Array.from(cart.entries())));
      refreshReorderBtn();
    } catch (e) {}

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join(String.fromCharCode(10)))}`, "_blank", "noopener,noreferrer");
  });
}

// FAQ Urdu translations hook
function updateFaqLang() {
  const isUr = typeof currentSiteLang !== "undefined" && currentSiteLang === "ur";
  const map = {
    "faq-title": isUr ? "اکثر پوچھے جانے والے سوالات" : "Frequently Asked Questions",
    "faq-subtitle": isUr ? "اوکاڑہ میں ڈیلیوری، اوقات کار اور آرڈرز کے بارے میں معلومات۔" : "Quick answers about delivery, timings, and orders in Okara.",
    "faq-q1": isUr ? "اوکاڑہ میں ڈیلیوری کہاں ہوتی ہے؟" : "Where do you deliver in Okara?",
    "faq-a1": isUr ? "ہم پورے اوکاڑہ شہر میں ڈیلیوری کرتے ہیں۔ ڈیلیوری چارجز 150 روپے ہیں اور 2,000 روپے سے زیادہ کے آرڈر پر مفت ہے۔" : "We deliver across Okara city. Delivery is PKR 150 and free on orders over PKR 2,000.",
    "faq-q2": isUr ? "آپ کے اوقاتِ کار کیا ہیں؟" : "What are your opening hours?",
    "faq-a2": isUr ? "ہم روزانہ رات 2 بجے سے دوپہر 2 بجے تک (پاکستانی وقت) کھلے ہیں۔" : "We are open daily from 2:00 AM to 2:00 PM (Pakistan Standard Time).",
    "faq-q3": isUr ? "کیا بلک یا کسٹم کیک آرڈر کر سکتے ہیں؟" : "Can I place bulk or custom cake orders?",
    "faq-a3": isUr ? "جی ہاں! تقریبات یا خاص آرڈرز کے لیے کم از کم 24 گھنٹے پہلے واٹس ایپ پر رابطہ کریں۔" : "Yes! Message us on WhatsApp at least 24 hours in advance for events or custom desserts.",
    "faq-q4": isUr ? "کون سے ادائیگی کے طریقے دستیاب ہیں؟" : "Which payment methods do you accept?",
    "faq-a4": isUr ? "کیش آن ڈیلیوری، جاز کیش، ایزی پیسہ، سادہ پے، نیا پے، بینک ٹرانسفر اور پے پال۔" : "Cash on Delivery, JazzCash, EasyPaisa, SadaPay, NayaPay, Bank Transfer, and PayPal.",
    "clear-cart-btn": isUr ? "کارٹ خالی کریں" : "Clear Cart",
    "reorder-btn": isUr ? "پچھلا آرڈر دہرائیں" : "Re-order Last",
    "apply-promo-btn": isUr ? "لاگو کریں" : "Apply"
  };
  Object.entries(map).forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  });
  updateCartTotalsUI();
}

if (typeof applySiteLanguage === "function") {
  const _origApplyLangV2 = applySiteLanguage;
  applySiteLanguage = function(lang) {
    _origApplyLangV2(lang);
    updateFaqLang();
  };
}
updateFaqLang();

// Scroll-to-Top & Nav Section Spy
const scrollTopBtn = document.getElementById("scroll-top-btn");
const navSpyLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const spySections = Array.from(navSpyLinks)
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

window.addEventListener("scroll", () => {
  if (scrollTopBtn) scrollTopBtn.classList.toggle("visible", window.scrollY > 360);
  const pos = window.scrollY + 140;
  let activeId = "";
  spySections.forEach((sec) => {
    if (sec.offsetTop <= pos) activeId = sec.id;
  });
  navSpyLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
  });
}, { passive: true });

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Register Service Worker (PWA offline support)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

/* Tri-Lingual Pack (EN / UR / PA) */
const LANG_TEXT = {
  en: {
    dir: "ltr",
    checking: "Checking...",
    emptyCart: (typeof LANG_TEXT !== "undefined" && typeof getActiveLang === "function" ? LANG_TEXT[getActiveLang()].emptyCart : "Your order is empty. Add items from the menu."),
    open: "Open Now",
    closed: "Closed · 2 AM",
    orderType: "Order Type",
    delivery: "Delivery",
    pickup: "Pickup",
    dineIn: "Dine-in",
    namePh: "Your Name",
    phonePh: "Phone Number (e.g. 0322-8453467)",
    addrPh: "Delivery Address (Area / Street / House)",
    notesPh: "Special instructions (less sugar, extra ice, etc.)",
    copy: "Copy",
    copied: "Copied!",
    payVia: (m) => `Pay Directly via ${m}`,
    refLabel: "Transaction ID / Reference",
    refPh: "Enter Txn ID after sending",
    deliveryFee: "Delivery Fee",
    free: "Free",
    apply: "Apply",
    clearCart: "Clear Cart",
    reorder: "Re-order Last",
    promoPh: "Promo code (e.g. BREW10)",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Quick answers about delivery, timings, and orders in Okara.",
    faqQ1: "Where do you deliver in Okara?",
    faqA1: "We deliver across Okara city. Delivery is PKR 150 and free on orders over PKR 2,000.",
    faqQ2: "What are your opening hours?",
    faqA2: "We are open daily from 2:00 AM to 2:00 PM (Pakistan Standard Time).",
    faqQ3: "Can I place bulk or custom cake orders?",
    faqA3: "Yes! Message us on WhatsApp at least 24 hours in advance for events or custom desserts.",
    faqQ4: "Which payment methods do you accept?",
    faqA4: "Cash on Delivery, JazzCash, EasyPaisa, SadaPay, NayaPay, Bank Transfer, and PayPal."
  },
  ur: {
    dir: "rtl",
    checking: "چیک کیا جا رہا ہے...",
    emptyCart: "آپ کا آرڈر خالی ہے۔ مینو سے آئٹمز شامل کریں۔",
    open: "ابھی کھلا ہے",
    closed: "بند ہے · رات 2 بجے",
    orderType: "آرڈر کی قسم",
    delivery: "ڈیلیوری (Delivery)",
    pickup: "پک اپ (Pickup)",
    dineIn: "ڈائن اِن (Dine-in)",
    namePh: "آپ کا نام",
    phonePh: "فون نمبر (مثال: 0322-8453467)",
    addrPh: "ڈیلیوری پتہ (علاقہ / گلی / گھر)",
    notesPh: "خاص ہدایات (کم چینی، زیادہ برف وغیرہ)",
    copy: "کاپی",
    copied: "کاپی ہوگیا!",
    payVia: (m) => `${m} سے ادائیگی کریں`,
    refLabel: "ٹرانزیکشن آئی ڈی / ریفرنس",
    refPh: "ادائیگی کے بعد Txn ID درج کریں",
    deliveryFee: "ڈیلیوری چارجز",
    free: "مفت",
    apply: "لاگو کریں",
    clearCart: "کارٹ خالی کریں",
    reorder: "پچھلا آرڈر دہرائیں",
    promoPh: "پرومو کوڈ (مثال: BREW10)",
    faqTitle: "اکثر پوچھے جانے والے سوالات",
    faqSub: "اوکاڑہ میں ڈیلیوری، اوقات کار اور آرڈرز کے بارے میں معلومات۔",
    faqQ1: "اوکاڑہ میں ڈیلیوری کہاں ہوتی ہے؟",
    faqA1: "ہم پورے اوکاڑہ شہر میں ڈیلیوری کرتے ہیں۔ ڈیلیوری چارجز 150 روپے ہیں اور 2,000 روپے سے زیادہ کے آرڈر پر مفت ہے۔",
    faqQ2: "آپ کے اوقاتِ کار کیا ہیں؟",
    faqA2: "ہم روزانہ رات 2 بجے سے دوپہر 2 بجے تک (پاکستانی وقت) کھلے ہیں۔",
    faqQ3: "کیا بلک یا کسٹم کیک آرڈر کر سکتے ہیں؟",
    faqA3: "جی ہاں! تقریبات یا خاص آرڈرز کے لیے کم از کم 24 گھنٹے پہلے واٹس ایپ پر رابطہ کریں۔",
    faqQ4: "کون سے ادائیگی کے طریقے دستیاب ہیں؟",
    faqA4: "کیش آن ڈیلیوری، جاز کیش، ایزی پیسہ، سادہ پے، نیا پے، بینک ٹرانسفر اور پے پال۔"
  },
  pa: {
    dir: "rtl",
    checking: "چیک ہو رہیا اے...",
    emptyCart: "تہاڈا آرڈر خالی اے۔ مینو توں چیزاں پاؤ۔",
    open: "ہن کھلیا اے",
    closed: "بند اے · رات 2 وجے",
    orderType: "آرڈر دی قسم",
    delivery: "ڈیلیوری (Delivery)",
    pickup: "پک اپ (Pickup)",
    dineIn: "ڈائن اِن (Dine-in)",
    namePh: "تہاڈا ناں",
    phonePh: "فون نمبر (مثال: 0322-8453467)",
    addrPh: "ڈیلیوری پتا (علاقہ / گلی / گھر)",
    notesPh: "خاص ہدایتاں (گھٹ مٹھا، ودھ برف وغیرہ)",
    copy: "کاپی",
    copied: "کاپی ہو گیا!",
    payVia: (m) => `${m} نال ادائیگی کرو`,
    refLabel: "ٹرانزیکشن آئی ڈی / ریفرنس",
    refPh: "ادائیگی مگروں Txn ID لکھو",
    deliveryFee: "ڈیلیوری چارجز",
    free: "مفت",
    apply: "لاگو کرو",
    clearCart: "کارٹ خالی کرو",
    reorder: "پچھلا آرڈر فیر کرو",
    promoPh: "پرومو کوڈ (مثال: BREW10)",
    faqTitle: "عام پچھے جان والے سوال",
    faqSub: "اوکاڑہ وچ ڈیلیوری، ویلے اتے آرڈراں بارے جانکاری۔",
    faqQ1: "اوکاڑہ وچ ڈیلیوری کتھے ہوندی اے؟",
    faqA1: "اسیں پورے اوکاڑہ شہر وچ ڈیلیوری کردے آں۔ ڈیلیوری 150 روپے اے اتے 2,000 توں ودھ دے آرڈر تے مفت اے۔",
    faqQ2: "تہاڈے ٹائمنگ کی نیں؟",
    faqA2: "اسیں ہر روز رات 2 وجے توں دوپہر 2 وجے تک (پاکستانی ویلے) کھلے آں۔",
    faqQ3: "کی بلک یا خاص کیک آرڈر ہو سکدے نیں؟",
    faqA3: "ہاں جی! پروگرام یا وڈے آرڈر لئی گھٹ از گھٹ 24 گھنٹے پہلاں واٹس ایپ تے رابطہ کرو۔",
    faqQ4: "ادائیگی دے کیڑے طریقے نیں؟",
    faqA4: "کیش آن ڈیلیوری، جاز کیش، ایزی پیسہ، سادہ پے، نیا پے، بینک ٹرانسفر اتے پے پال۔"
  }
};

function getActiveLang() {
  const l = (typeof currentSiteLang !== "undefined" && currentSiteLang) ? currentSiteLang : "en";
  return LANG_TEXT[l] ? l : "en";
}

function applyTriLanguage(lang) {
  const safeLang = LANG_TEXT[lang] ? lang : "en";
  const t = LANG_TEXT[safeLang];

  if (typeof currentSiteLang !== "undefined") {
    currentSiteLang = safeLang;
  } else {
    window.currentSiteLang = safeLang;
  }

  // Reuse existing EN/UR translator if present (Punjabi falls back to Urdu base first, then overrides below)
  if (typeof applySiteLanguage === "function") {
    const _base = window._origApplySiteLanguageForTri || null;
    if (_base) {
      _base(safeLang === "pa" ? "ur" : safeLang);
    }
  }

  document.documentElement.lang = safeLang;
  document.documentElement.dir = t.dir;

  try { localStorage.setItem("bnb-lang", safeLang); } catch (e) {}

  // Update active button state
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === safeLang);
  });

  // Live store status badge
  const statusEl = document.getElementById("store-status");
  if (statusEl) {
    const pktHour = (new Date().getUTCHours() + 5) % 24;
    const isOpen = pktHour >= 2 && pktHour < 14;
    statusEl.classList.toggle("open", isOpen);
    statusEl.classList.toggle("closed", !isOpen);
    statusEl.textContent = isOpen ? t.open : t.closed;
  }

  // Order details form
  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const setPh = (id, val) => { const el = document.getElementById(id); if (el) el.placeholder = val; };

  setText("order-type-label", t.orderType);
  setPh("cust-name", t.namePh);
  setPh("cust-phone", t.phonePh);
  setPh("cust-address", t.addrPh);
  setPh("order-notes", t.notesPh);
  setPh("promo-input", t.promoPh);
  setText("apply-promo-btn", t.apply);
  setText("clear-cart-btn", t.clearCart);
  setText("reorder-btn", t.reorder);
  setText("delivery-fee-label", t.deliveryFee);
  setText("payment-ref-label", t.refLabel);
  setPh("payment-ref", t.refPh);

  const typeEl = document.getElementById("order-type");
  if (typeEl) {
    const optMap = { "Delivery": t.delivery, "Pickup": t.pickup, "Dine-in": t.dineIn };
    typeEl.querySelectorAll("option").forEach((opt) => {
      if (optMap[opt.value]) opt.textContent = optMap[opt.value];
    });
  }

  // Copy button label & Pay Directly button
  const copyLabel = document.querySelector("#copy-account-btn .copy-label");
  if (copyLabel) copyLabel.textContent = t.copy;

  const paySelect = document.getElementById("payment-method");
  const payBtn = document.getElementById("direct-pay-btn");
  if (payBtn && paySelect && !payBtn.hidden) {
    payBtn.textContent = t.payVia(paySelect.value);
  }

  // FAQ section
  setText("faq-title", t.faqTitle);
  setText("faq-subtitle", t.faqSub);
  setText("faq-q1", t.faqQ1); setText("faq-a1", t.faqA1);
  setText("faq-q2", t.faqQ2); setText("faq-a2", t.faqA2);
  setText("faq-q3", t.faqQ3); setText("faq-a3", t.faqA3);
  setText("faq-q4", t.faqQ4); setText("faq-a4", t.faqA4);

  if (typeof updateCartTotalsUI === "function") updateCartTotalsUI();
}

// Keep reference to original applySiteLanguage so we don't recurse
if (typeof applySiteLanguage === "function") {
  window._origApplySiteLanguageForTri = applySiteLanguage;
}

// Wire up 3-way buttons
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTriLanguage(btn.dataset.lang);
  });
});

// Restore saved language on load
(function() {
  let saved = "en";
  try { saved = localStorage.getItem("bnb-lang") || "en"; } catch (e) {}
  applyTriLanguage(saved);
})();

// Sync Language Dropdown (#lang-select)
const langSelectEl = document.getElementById("lang-select");
if (langSelectEl) {
  let savedLang = "en";
  try { savedLang = localStorage.getItem("bnb-lang") || "en"; } catch (e) {}
  langSelectEl.value = savedLang;

  langSelectEl.addEventListener("change", (e) => {
    const chosen = e.target.value;
    if (typeof applyTriLanguage === "function") {
      applyTriLanguage(chosen);
    } else if (typeof applySiteLanguage === "function") {
      applySiteLanguage(chosen);
    }
    langSelectEl.value = chosen;
  });
}

/* Sync Empty Cart Text */
function syncEmptyCartText() {
  if (typeof cart !== "undefined" && cart.size > 0) return;
  const lang = typeof getActiveLang === "function" ? getActiveLang() : "en";
  const msg = (typeof LANG_TEXT !== "undefined" && LANG_TEXT[lang]?.emptyCart)
    ? LANG_TEXT[lang].emptyCart
    : "Your order is empty. Add items from the menu.";
  const itemsEl = document.getElementById("cart-items") || document.querySelector(".cart-items");
  if (!itemsEl) return;
  const emptyEl = itemsEl.querySelector(".cart-empty, .empty-cart") || itemsEl.querySelector("p");
  if (emptyEl) {
    emptyEl.textContent = msg;
  } else if (itemsEl.children.length === 0) {
    itemsEl.textContent = msg;
  }
}

if (typeof applyTriLanguage === "function") {
  const _origTriForEmpty = applyTriLanguage;
  applyTriLanguage = function(lang) {
    _origTriForEmpty(lang);
    syncEmptyCartText();
  };
}

if (typeof renderCart === "function") {
  const _origRenderForEmpty = renderCart;
  renderCart = function() {
    _origRenderForEmpty();
    syncEmptyCartText();
  };
}

syncEmptyCartText();
