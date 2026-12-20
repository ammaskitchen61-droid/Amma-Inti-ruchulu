// IMPORTANT: Replace this with your WhatsApp number, including country code.
// Example format for India: 919876543210 (no +, spaces or hyphens).
const WHATSAPP_NUMBER = "919550248234";

// Amma's Kitchen menu. Prices and pack sizes are confirmed on WhatsApp.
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

const categoryImages = {
  "snacks": "images/snacks.png",
  "podis": "images/podis.png",
  "veg-pickles": "images/veg-pickles.png",
  "non-veg-pickles": "images/non-veg-pickles.png"
};

let cart = [];
let activeCategory = "all";

function displayMenu() {
  const visibleFoods = foods
    .map((food, index) => ({ ...food, index }))
    .filter(food => activeCategory === "all" || food.category === activeCategory);

  document.getElementById("foodList").innerHTML = visibleFoods.map(food => `
    <article class="food-card">
      <div class="food-visual"><img src="${food.image || categoryImages[food.category]}" alt="${food.name} homemade food" loading="lazy"></div>
      <span class="food-category">${food.categoryLabel}</span>
      <h3>${food.name}</h3>
      <p>${food.description}</p>
      <div class="food-bottom">
        <strong class="price-on-request">Price on request</strong>
        <button type="button" onclick="addToCart(${food.index})">+ Add</button>
      </div>
    </article>
  `).join("");
}

function addToCart(index) {
  const selected = foods[index];
  const existing = cart.find(item => item.name === selected.name);
  if (existing) existing.quantity += 1;
  else cart.push({ ...selected, quantity: 1 });
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const container = document.getElementById("cartItems");
  if (cart.length === 0) {
    container.textContent = "Your basket is empty. Add something delicious!";
  } else {
    container.innerHTML = cart.map((item, index) => `
      <div class="cart-row">
        <span>${item.name} × ${item.quantity}</span>
        <button class="remove-btn" type="button" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `).join("");
  }
  document.getElementById("total").textContent = cart.length ? "Confirm on WhatsApp" : "To be confirmed";
}

function buildOrderMessage() {
  const lines = cart.map(item => `${item.name} x ${item.quantity} (${item.categoryLabel})`);
  return `Hello Amma's Kitchen! I would like to enquire about ordering:\n\n${lines.join("\n")}\n\nPlease share the available pack sizes, prices and delivery details.`;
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
  openWhatsApp("Hello Amma's Kitchen! I would like to know more about your menu and delivery.");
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
