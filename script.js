const menuItems = [
  // 01 The Coffee Classics
  { name: "Espresso", price: "PKR 350.00", category: "coffee-classics" },
  { name: "Americano", price: "PKR 450.00", category: "coffee-classics" },
  { name: "Cappuccino", price: "PKR 550.00", category: "coffee-classics" },
  { name: "Café Latte", price: "PKR 550.00", category: "coffee-classics" },
  { name: "Hot Chocolate", price: "PKR 600.00", category: "coffee-classics" },
  { name: "Mocha", price: "PKR 650.00", category: "coffee-classics" },
  { name: "Dark Mocha", price: "PKR 700.00", category: "coffee-classics" },
  { name: "White Mocha", price: "PKR 700.00", category: "coffee-classics" },

  // 02 The Flavoured Affair
  { name: "Mocha", price: "PKR 700.00", category: "flavoured-affair" },
  { name: "Spanish Latte", price: "PKR 650.00", category: "flavoured-affair" },
  { name: "Hazelnut Latte", price: "PKR 650.00", category: "flavoured-affair" },
  { name: "Vanilla Latte", price: "PKR 650.00", category: "flavoured-affair" },
  { name: "Caramel Latte", price: "PKR 650.00", category: "flavoured-affair" },
  { name: "Butterscotch Latte", price: "PKR 700.00", category: "flavoured-affair" },
  { name: "Peanut Butter Latte", price: "PKR 700.00", category: "flavoured-affair" },
  { name: "Pistachio Latte", price: "PKR 700.00", category: "flavoured-affair" },

  // 03 The Frappe Affair
  { name: "Caramel Frappe", price: "PKR 850.00", category: "frappe-affair" },
  { name: "Hazelnut Frappe", price: "PKR 850.00", category: "frappe-affair" },
  { name: "Vanilla Frappe", price: "PKR 850.00", category: "frappe-affair" },
  { name: "Peanut Butter Frappe", price: "PKR 850.00", category: "frappe-affair" },
  { name: "Butterscotch Frappe", price: "PKR 850.00", category: "frappe-affair" },
  { name: "Pistachio Frappe", price: "PKR 900.00", category: "frappe-affair" },
  { name: "Nutella Frappe", price: "PKR 850.00", category: "frappe-affair" },
  { name: "Strawberry Frappe", price: "PKR 850.00", category: "frappe-affair" },
  { name: "Kinder Frappe", price: "PKR 850.00", category: "frappe-affair" },

  // 04 The Iced Edit
  { name: "Iced Americano", price: "PKR 500.00", category: "iced-edit" },
  { name: "Iced Latte", price: "PKR 650.00", category: "iced-edit" },
  { name: "Iced Spanish Latte", price: "PKR 750.00", category: "iced-edit" },
  { name: "Iced Hazelnut Latte", price: "PKR 750.00", category: "iced-edit" },
  { name: "Iced Vanilla Latte", price: "PKR 750.00", category: "iced-edit" },
  { name: "Iced Caramel Latte", price: "PKR 750.00", category: "iced-edit" },
  { name: "Iced Butterscotch Latte", price: "PKR 750.00", category: "iced-edit" },
  { name: "Iced Peanut Butter Latte", price: "PKR 750.00", category: "iced-edit" },
  { name: "Iced Pistachio Latte", price: "PKR 800.00", category: "iced-edit" },
  { name: "Mocha", price: "PKR 700.00", category: "iced-edit" },
  { name: "Dark Mocha", price: "PKR 750.00", category: "iced-edit" },
  { name: "White Mocha", price: "PKR 750.00", category: "iced-edit" },

  // 05 The Matcha Ritual
  { name: "Brew Classic Matcha", price: "PKR 950.00", category: "matcha-ritual", note: "Hot/cold" },
  { name: "Strawberry Matcha", price: "PKR 999.00", category: "matcha-ritual", note: "Cold" },
  { name: "Vanilla Matcha", price: "PKR 999.00", category: "matcha-ritual", note: "Cold" },

  // 06 The Burger Society
  { name: "Double Smashed Beef Burger", price: "PKR 1,499.00", category: "burger-society", note: "Fries & regular drink" },
  { name: "Cheese Lover Beef Burger", price: "PKR 1,599.00", category: "burger-society", note: "Fries & regular drink" },
  { name: "Chicken Fillet Supreme Burger", price: "PKR 750.00", category: "burger-society" },
  { name: "The Big Grilled Chicken Burger", price: "PKR 650.00", category: "burger-society" },
  { name: "Chicken Crunch Burger", price: "PKR 580.00", category: "burger-society" },
  { name: "Big Daddy Burger", price: "PKR 950.00", category: "burger-society" },

  // 07 Between The Breads
  { name: "Stuffed Chicken", price: "PKR 699.00", category: "between-breads" },
  { name: "Club Sandwich", price: "PKR 699.00", category: "between-breads" },
  { name: "Grilled Chicken Sandwich", price: "PKR 600.00", category: "between-breads" },
  { name: "Triple Decker Sandwich", price: "PKR 899.00", category: "between-breads" },

  // 08 Pasta Perfection
  { name: "Alfredo Pasta", price: "PKR 999.00", category: "pasta-perfection" },
  { name: "Penne Arrabiata Pasta", price: "PKR 949.00", category: "pasta-perfection" },

  // 09 The Sizzling Affair
  { name: "Mexican Steak", price: "PKR 1,499.00", category: "sizzling-affair" },
  { name: "Moroccan Steak", price: "PKR 1,499.00", category: "sizzling-affair" },
  { name: "Tarragon Steak", price: "PKR 1,550.00", category: "sizzling-affair" },
  { name: "Mushroom Steak", price: "PKR 1,499.00", category: "sizzling-affair" },
  { name: "Black Pepper Steak", price: "PKR 1,499.00", category: "sizzling-affair" },

  // 10 Crave Corner
  { name: "Peri Peri Bites", price: "PKR 699.00", category: "crave-corner", note: "6-pcs" },
  { name: "Belford Stuffed Chicken", price: "PKR 1,400.00", category: "crave-corner" },
  { name: "Nuggets", price: "PKR 549.00", category: "crave-corner", note: "6-pcs" },
  { name: "Plain Fries", price: "PKR 300.00", category: "crave-corner" },
  { name: "Loaded Fries", price: "PKR 600.00", category: "crave-corner" },
  { name: "Honey Wings", price: "PKR 650.00", category: "crave-corner", note: "6-pcs" },
  { name: "Hot Garlic Wings", price: "PKR 650.00", category: "crave-corner", note: "6-pcs" },
  { name: "Stuffed Chicken", price: "PKR 1,350.00", category: "crave-corner" }
];

const menuGrid = document.getElementById("menu-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function renderMenu(category = "all") {
  const filtered = category === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === category);

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <div class="menu-card">
        <div class="menu-card-header">
          <h3>${item.name}</h3>
          <span class="price">${item.price}</span>
        </div>
        ${item.note ? `<p class="note">${item.note}</p>` : ""}
      </div>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  });
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  formStatus.textContent = `Thanks, ${name}! Your request for Brew & Barrel Okara has been received.`;
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();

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
  }
];

const reviewsGrid = document.getElementById("reviews-grid");
const langButtons = document.querySelectorAll(".lang-btn");

function renderReviews(lang = "en") {
  reviewsGrid.innerHTML = reviewsData
    .map(
      (r) => `
      <div class="review-card ${lang === "ur" ? "rtl" : ""}">
        <div>
          <div class="review-stars"><svg class="icon-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg class="icon-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg class="icon-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg class="icon-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><svg class="icon-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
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

renderReviews();
