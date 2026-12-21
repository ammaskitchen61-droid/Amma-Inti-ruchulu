// IMPORTANT: Replace this with your WhatsApp number, including country code.
// Example format for India: 919876543210 (no +, spaces or hyphens).
const WHATSAPP_NUMBER = "919550248234";

// Amma Inti Ruchulu menu. Prices and pack sizes are confirmed on WhatsApp.
const foods = [
  { name: "Arisalu", description: "Traditional Andhra jaggery and rice-flour sweet", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍘", image: "images/ariselu.jpg" },
  { name: "Nuvvula Arisalu", description: "Arisalu with roasted sesame seeds", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍘" , image: "images/nuvvula-arisalu.jpg" },
  { name: "Nethi Arisalu", description: "Rich ghee-flavoured traditional arisalu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍯", image: "images/ariselu.jpg" },
  { name: "Nethi Nuvvula Arisalu", description: "Ghee-rich arisalu with sesame seeds", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍘" , image: "images/nuvvula-arisalu.jpg" },
  { name: "Minapa Janthikalu", description: "Crispy urad-dal janthikalu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥨" , image: "images/minapa-janthikalu.jpg" },
  { name: "Saggubiyyam Janthikalu", description: "Crunchy sabudana janthikalu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥨"   , image: "images/saggubiyyam-janthikalu.jpg" },
  { name: "Ragi Janthikalu", description: "Traditional finger-millet janthikalu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥨"  , image: "images/ragi-janthikalu.jpg" },
  { name: "Senagapindi Janthikalu", description: "Crispy chickpea-flour janthikalu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥨" , image: "images/senagapindi-janthikalu.jpg" },
  { name: "Laddu", description: "Traditional homemade laddu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟠" , image: "images/laddu.jpg" },
  { name: "Nethi Laddu", description: "Ghee-rich homemade laddu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟠" , image: "images/laddu.jpg" },
  { name: "Kajjikayalu", description: "Crisp pastry with a sweet filling", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥟"  , image: "images/kajjikayalu.jpg" },
  { name: "Sunnundalu", description: "Classic urad-dal laddus", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟤" , image: "images/sunnundalu.jpg" },
  { name: "Bellam Sunnundalu", description: "Urad-dal laddus sweetened with jaggery", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟤" , image: "images/bellam-sunnundalu.jpg" },
  { name: "Gavvalu", description: "Traditional shell-shaped sweet snack", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🐚"  , image: "images/gavvalu.jpg" },
  { name: "Bellam Gavvalu", description: "Shell-shaped sweets coated with jaggery", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍯" , image: "images/bellam-gavvalu.jpg" },
  { name: "Karam Boondi", description: "Spicy, crunchy homemade boondi", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥣"   , image: "images/karam-boondi.jpg" },
  { name: "Sweet Boondi", description: "Traditional sweet boondi", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟠" , image: "images/sweet-boondi.jpg" },
  { name: "Chekkalu", description: "Crunchy Andhra-style savoury snack", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🫓"  , image: "images/chekkalu.jpg" },
  { name: "Masala Peanuts", description: "Crunchy spiced peanut snack", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥜"  , image: "images/masala-peanuts.jpg" },
  { name: "Masala Kaju", description: "Cashews tossed in a savoury masala", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥜"  , image: "images/masala-kaju.jpg" },
  { name: "Peanut Chikki", description: "Crunchy peanut and jaggery brittle", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍬" , image: "images/peanut-chikki.jpg" },
  { name: "Kaju Chikki", description: "Cashew and jaggery brittle", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍬"  , image: "images/kaju-chikki.jpg" },
  { name: "Ragi Laddu", description: "Homemade finger-millet laddu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟤", image: "images/ragi-laddu.jpg" },
  { name: "Nuvvula Chikki", description: "Crunchy sesame-seed and jaggery chikki", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍬", image: "images/nuvvula-chikki.jpg" },
  { name: "Badusha", description: "Traditional flaky Indian sweet", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍩"  , image: "images/badusha.jpg" },
  { name: "Sajja Boorelu", description: "Traditional pearl-millet sweet fritters", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟤" , image: "images/sajja-boorelu.jpg" },
  { name: "Chalimidi", description: "Traditional rice-flour and jaggery sweet", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍯" , image: "images/chalimidi.jpg" },
  { name: "Mysore Pak", description: "Classic rich gram-flour sweet", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟨" , image: "images/mysore-pak.jpg" },
  { name: "Milk Mysore Pak", description: "Soft, milk-rich Mysore pak", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟨" , image: "images/milk-mysore-pak.jpg" },
  { name: "Ribbon Pakodi", description: "Crispy ribbon-shaped savoury snack", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥨"  , image: "images/ribbon-pakodi.jpg" },
  { name: "Nalla Karam", description: "Traditional Andhra black spice karam", category: "podis", categoryLabel: "Podis", emoji: "🌶️", image: "images/nalla-karam.jpg" },
  { name: "Kobbari Karam", description: "Coconut karam podi", category: "podis", categoryLabel: "Podis", emoji: "🥥" , image: "images/kobbari-karam.jpg" },
  { name: "Sambaar Karam (Curry Masala)", description: "Homemade sambar and curry masala", category: "podis", categoryLabel: "Podis", emoji: "🫙" , image: "images/sambaar-karam.jpg" },
  { name: "Palli Podi", description: "Roasted peanut podi", category: "podis", categoryLabel: "Podis", emoji: "🥜" , image: "images/palli-podi.jpg" },
  { name: "Kandi Podi", description: "Roasted toor dal spice powder", category: "podis", categoryLabel: "Podis", emoji: "🌶️" , image: "images/kandi-podi.jpg" },
  { name: "Nuvvula Podi", description: "Nutty sesame spice powder", category: "podis", categoryLabel: "Podis", emoji: "🥄", image: "images/nuvvula-podi.jpg" },
  { name: "Karivepaku Karam", description: "Aromatic curry-leaf karam", category: "podis", categoryLabel: "Podis", emoji: "🍃", image: "images/karivepaku-karam.jpg" },
  { name: "Munagaku Karam", description: "Drumstick-leaf karam podi", category: "podis", categoryLabel: "Podis", emoji: "🌿" , image: "images/munagaku-karam.jpg" },
  { name: "Flaxseed Podi", description: "Nutty flaxseed spice powder", category: "podis", categoryLabel: "Podis", emoji: "🥄", image: "images/flaxseed-podi-karam.jpg" },
  { name: "Vellulli Karam", description: "Garlic-flavoured karam podi", category: "podis", categoryLabel: "Podis", emoji: "🧄", image: "images/vellulli-karam.jpg" },
  { name: "Putnala Podi", description: "Roasted gram podi", category: "podis", categoryLabel: "Podis", emoji: "🫙", image: "images/putnala-podi.jpg" },
  { name: "Idli Karam", description: "Spiced podi for idli and dosa", category: "podis", categoryLabel: "Podis", emoji: "🍽️", image: "images/idli-karam.jpg" },
  { name: "Dhaniyala Karam", description: "Coriander-seed spice karam", category: "podis", categoryLabel: "Podis", emoji: "🌱", image: "images/dhaniyala-karam.jpg" },
  { name: "Avakai", description: "Traditional Andhra mango pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🥭", image: "images/avakai.jpg" },
  { name: "Mango Thokku Pickle", description: "Grated mango Andhra-style pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🥭", image: "images/mango-thokku-pickle.jpg" },
  { name: "Cut Mango Pickle", description: "Classic cut mango pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🥭", image: "images/cut-mango-pickle.jpg" },
  { name: "Lemon Pickle", description: "Traditional tangy lemon pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🍋", image: "images/lemon-pickle.jpg" },
  { name: "Tomato Pickle", description: "Homestyle spicy tomato pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🍅", image: "images/tomato-pickle.jpg" },
  { name: "Gongura Pickle", description: "Tangy sorrel-leaf pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🌿", image: "images/gongura-pickle.jpg" },
  { name: "Drumstick Pickle", description: "Traditional drumstick pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🌿", image: "images/drumstick-pickle.jpg" },
  { name: "Usirikay Pickle", description: "Andhra-style gooseberry pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🫒", image: "images/usirikay-pickle.jpg" },
  { name: "Pudina Pickle", description: "Fresh mint-leaf pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🌱", image: "images/pudina-pickle.jpg" },
  { name: "Kothimeera Pickle", description: "Coriander-leaf pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🌿", image: "images/kothimeera-pickle.jpg" },
  { name: "Garlic Pickle", description: "Bold and flavourful garlic pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🧄", image: "images/garlic-pickle.jpg" },
  { name: "Cauliflower Pickle", description: "Spiced cauliflower pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🥦", image: "images/cauliflower-pickle.jpg" },
  { name: "Pandu Mirchi Pickle", description: "Andhra red chilli pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🌶️", image: "images/pandu-mirchi-pickle.jpg" },
  { name: "Chicken Pickle", description: "Traditional Andhra-style chicken pickle", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍗", image: "images/chicken-pickle.jpg" },
  { name: "Chicken Boneless Pickle", description: "Boneless chicken Andhra pickle", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍗", image: "images/chicken-boneless-pickle.jpg" },
  { name: "Gongura Chicken Pickle", description: "Chicken pickle with tangy gongura", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍃", image: "images/gongura-chicken-pickle.jpg" },
  { name: "Chicken Thokku Pickle", description: "Thick, flavourful chicken thokku", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍗", image: "images/chicken-thokku-pickle.jpg" },
  { name: "Mutton Pickle", description: "Traditional Andhra-style mutton pickle", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍖", image: "images/mutton-pickle.jpg" },
  { name: "Mutton Boneless Pickle", description: "Boneless mutton Andhra pickle", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍖", image: "images/mutton-boneless-pickle.jpg" },
  { name: "Gongura Mutton Pickle", description: "Mutton pickle with tangy gongura", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍃", image: "images/gongura-mutton-pickle.jpg" },
  { name: "Prawn Pickle", description: "Spicy homemade Andhra prawn pickle", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍤", image: "images/prawn-pickle.jpg" },
  { name: "Gongura Prawn Pickle", description: "Prawn pickle with tangy gongura", category: "non-veg-pickles", categoryLabel: "Non-Veg Pickles", emoji: "🍃", image: "images/gongura-prawn-pickle.jpg" },
  { name: "Chintakay Pachadi", description: "Traditional tangy tamarind pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🌿", image: "images/chintakay-pickle.jpg" },
  { name: "Kakarkay Pickle", description: "Homestyle bitter gourd pickle", category: "veg-pickles", categoryLabel: "Veg Pickles", emoji: "🥒", image: "images/kakarkay-pickle.jpg" },
  { name: "Dry Fruit Laddu", description: "Homemade laddu with assorted dry fruits", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥜", image: "images/dry-fruit-laddu.jpg" },
  { name: "Dry Fruit Bites", description: "Bite-sized homemade dry fruit treats", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🍬", image: "images/dry-fruit-bites.jpg" },
  { name: "Nuvvula Laddu", description: "Traditional sesame seed laddu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟤", image: "images/nuvvula-laddu.jpg" },
  { name: "Kobbari Laddu", description: "Homemade coconut laddu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🥥", image: "images/kobbari-laddu.jpg" },
  { name: "Ravva Laddu", description: "Traditional semolina laddu", category: "snacks", categoryLabel: "South Indian Snacks", emoji: "🟠", image: "images/ravva-laddu.jpg" }
];

// Suggested premium retail benchmark prices in INR. Review ingredient, packaging, labour and delivery costs before publishing.
const premiumBasePrices = {
  "snacks": {
    "Arisalu": 160,
    "Nuvvula Arisalu": 170,
    "Nethi Arisalu": 190,
    "Nethi Nuvvula Arisalu": 200,
    "Minapa Janthikalu": 160,
    "Saggubiyyam Janthikalu": 170,
    "Ragi Janthikalu": 170,
    "Senagapindi Janthikalu": 155,
    "Laddu": 160,
    "Nethi Laddu": 190,
    "Kajjikayalu": 180,
    "Sunnundalu": 200,
    "Bellam Sunnundalu": 210,
    "Gavvalu": 150,
    "Bellam Gavvalu": 160,
    "Karam Boondi": 145,
    "Sweet Boondi": 150,
    "Chekkalu": 150,
    "Masala Peanuts": 150,
    "Masala Kaju": 320,
    "Peanut Chikki": 145,
    "Kaju Chikki": 280,
    "Ragi Laddu": 180,
    "Nuvvula Chikki": 160,
    "Badusha": 190,
    "Sajja Boorelu": 190,
    "Chalimidi": 170,
    "Mysore Pak": 220,
    "Milk Mysore Pak": 260,
    "Ribbon Pakodi": 150,
    "Dry Fruit Laddu": 350,
    "Dry Fruit Bites": 380,
    "Nuvvula Laddu": 190,
    "Kobbari Laddu": 170,
    "Ravva Laddu": 160
  },
  "podis": {
    "Nalla Karam": 90,
    "Kobbari Karam": 100,
    "Sambaar Karam (Curry Masala)": 95,
    "Palli Podi": 90,
    "Kandi Podi": 90,
    "Nuvvula Podi": 110,
    "Karivepaku Karam": 105,
    "Munagaku Karam": 110,
    "Flaxseed Podi": 110,
    "Vellulli Karam": 110,
    "Putnala Podi": 85,
    "Idli Karam": 95,
    "Dhaniyala Karam": 90
  },
  "veg-pickles": {
    "Avakai": 190,
    "Mango Thokku Pickle": 190,
    "Cut Mango Pickle": 190,
    "Lemon Pickle": 180,
    "Tomato Pickle": 180,
    "Gongura Pickle": 200,
    "Drumstick Pickle": 210,
    "Usirikay Pickle": 200,
    "Pudina Pickle": 190,
    "Kothimeera Pickle": 190,
    "Garlic Pickle": 230,
    "Cauliflower Pickle": 190,
    "Pandu Mirchi Pickle": 210,
    "Chintakay Pachadi": 190,
    "Kakarkay Pickle": 200
  },
  "non-veg-pickles": {
    "Chicken Pickle": 420,
    "Chicken Boneless Pickle": 470,
    "Gongura Chicken Pickle": 450,
    "Chicken Thokku Pickle": 440,
    "Mutton Pickle": 590,
    "Mutton Boneless Pickle": 630,
    "Gongura Mutton Pickle": 650,
    "Prawn Pickle": 470,
    "Gongura Prawn Pickle": 520
  }
};
function roundTo(value, unit=5) { return Math.round(value / unit) * unit; }
function pricesFor(food) {
  const base = premiumBasePrices[food.category]?.[food.name] ?? (food.category === "podis" ? 95 : food.category === "veg-pickles" ? 190 : food.category === "non-veg-pickles" ? 450 : 160);
  if (food.category === "podis") return { "100 g": base, "250 g": roundTo(base * 2.35), "500 g": roundTo(base * 4.5, 10) };
  const premiumFactor = (food.name.includes("Dry Fruit") || food.name.includes("Kaju")) ? 1 : 1;
  return { "250 g": base, "500 g": roundTo(base * 1.95), "1 kg": roundTo(base * 3.8, 10) };
}
foods.forEach(food => { food.prices = pricesFor(food); });

const categoryImages = {
  "snacks": "images/snacks.png",
  "podis": "images/podis.png",
  "veg-pickles": "images/veg-pickles.png",
  "non-veg-pickles": "images/non-veg-pickles.png"
};

let cart = [];
let activeCategory = "all";

function displayMenu() {
  const visibleFoods = foods.map((food, index) => ({ ...food, index }))
    .filter(food => activeCategory === "all" || food.category === activeCategory);
  document.getElementById("foodList").innerHTML = visibleFoods.map(food => {
    const sizes = Object.entries(food.prices);
    const options = sizes.map(([size]) => `<option value="${size}">${size}</option>`).join("");
    return `<article class="food-card">
      <div class="food-visual"><img src="${food.image || categoryImages[food.category]}" alt="${food.name} homemade food" loading="lazy"></div>
      <span class="food-category">${food.categoryLabel}</span><h3>${food.name}</h3><p>${food.description}</p>
      <div class="product-order-controls">
        <label>Pack size<select id="pack-${food.index}" onchange="updateCardPrice(${food.index})">${options}</select></label>
        <label>Quantity<select id="qty-${food.index}">${Array.from({length: 10}, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join("")}</select></label>
      </div>
      <div class="food-bottom"><strong class="product-price" id="price-${food.index}">₹${sizes[0][1]}</strong><button type="button" onclick="addToCart(${food.index})">+ Add to basket</button></div>
    </article>`;
  }).join("");
}

function updateCardPrice(index) {
  const food = foods[index]; const size = document.getElementById(`pack-${index}`).value;
  document.getElementById(`price-${index}`).textContent = `₹${food.prices[size]}`;
}

function addToCart(index) {
  const food = foods[index];
  const size = document.getElementById(`pack-${index}`).value;
  const qty = Math.max(1, Math.min(99, parseInt(document.getElementById(`qty-${index}`).value, 10) || 1));
  const existing = cart.find(item => item.name === food.name && item.size === size);
  if (existing) existing.quantity = Math.min(99, existing.quantity + qty);
  else cart.push({ ...food, size, unitPrice: food.prices[size], quantity: qty });
  updateCart();
}

function removeFromCart(index) { cart.splice(index, 1); updateCart(); }
function changeCartQuantity(index, delta) {
  cart[index].quantity = Math.max(1, Math.min(99, cart[index].quantity + delta)); updateCart();
}
function updateCart() {
  const container = document.getElementById("cartItems");
  if (!cart.length) container.textContent = "Your basket is empty. Add something delicious!";
  else container.innerHTML = cart.map((item, index) => `<div class="cart-row cart-row-priced">
    <span><b>${item.name}</b><small>${item.size} · ₹${item.unitPrice} each</small></span>
    <span class="cart-qty"><button type="button" aria-label="Decrease quantity" onclick="changeCartQuantity(${index},-1)">−</button><b>${item.quantity}</b><button type="button" aria-label="Increase quantity" onclick="changeCartQuantity(${index},1)">+</button></span>
    <strong>₹${item.unitPrice * item.quantity}</strong><button class="remove-btn" type="button" onclick="removeFromCart(${index})">Remove</button>
  </div>`).join("");
  const total = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  document.getElementById("total").textContent = cart.length ? `₹${total.toLocaleString("en-IN")}` : "₹0";
  const count = cart.reduce((sum,item)=>sum+item.quantity,0);
  const headerCount=document.getElementById("headerCartCount"); if(headerCount) headerCount.textContent=count;
}

function buildOrderMessage() {
  const lines = cart.map(item => `${item.name} — ${item.size} × ${item.quantity} @ ₹${item.unitPrice} = ₹${item.unitPrice * item.quantity}`);
  const total = cart.reduce((sum,item)=>sum+item.unitPrice*item.quantity,0);
  return `Hello Amma Inti Ruchulu! I would like to place this order:\n\n${lines.join("\n")}\n\nProduct total: ₹${total}\nPlease confirm availability, delivery charges and final amount.`;
}

function openWhatsApp(message) {
  if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
    alert("Please add your 10-digit Indian WhatsApp number in script.js first. Use the format 91XXXXXXXXXX.");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

document.getElementById("whatsappOrder").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Please add at least one item to your basket.");
    return;
  }
  openWhatsApp(buildOrderMessage());
});

document.getElementById("contactWhatsApp").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Hello Amma Inti Ruchulu! I would like to know more about your menu and delivery.");
});

document.getElementById("categoryFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter-btn").forEach(item => item.classList.toggle("active", item === button));
  displayMenu();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
displayMenu();
updateCart();
