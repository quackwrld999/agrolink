const productData = {
  "beef-bone-in": {
    name: "Beef Bone-In",
    price: 840,
    unit: "kg",
    image: "images/beef-bone-in.jpg",
    description: "Fresh quality beef bone-in cut, perfect for daily curry, traditional meals and rich homemade recipes.",
    category: "meat",
    categoryLabel: "Meat",
    tags: ["Meat", "Highest Selling"],
    similarText: "Similar: Boneless Beef, Tehari Cut",
    recommended: false,
    bestSelling: true,
    similar: ["boneless-beef", "tehari-cut", "lean-meat"]
  },

  "boneless-beef": {
    name: "Boneless Beef",
    price: 1050,
    unit: "kg",
    image: "images/boneless-beef.jpg",
    description: "Clean and premium boneless beef prepared for easy cooking, steaks, curries and family meals.",
    category: "meat",
    categoryLabel: "Meat",
    tags: ["Meat"],
    similarText: "Similar: Lean Meat, Beef Bone-In",
    recommended: false,
    bestSelling: false,
    similar: ["beef-bone-in", "lean-meat", "tehari-cut"]
  },

  "lean-meat": {
    name: "Lean Meat",
    price: 1400,
    unit: "kg",
    image: "images/lean-meat.jpg",
    description: "Premium lean meat with less fat, ideal for healthy cooking, protein-rich meals and special family dishes.",
    category: "meat",
    categoryLabel: "Meat",
    tags: ["Meat", "Recommended"],
    similarText: "Similar: Boneless Beef, Tehari Cut",
    recommended: true,
    bestSelling: false,
    similar: ["boneless-beef", "tehari-cut", "beef-bone-in"]
  },

  "tehari-cut": {
    name: "Tehari Cut",
    price: 920,
    unit: "kg",
    image: "images/tehari-cut.jpg",
    description: "Perfectly prepared beef cut for tehari, biryani and festive cooking with rich flavor and texture.",
    category: "meat",
    categoryLabel: "Meat",
    tags: ["Meat", "Highest Selling"],
    similarText: "Similar: Beef Bone-In, Lean Meat",
    recommended: false,
    bestSelling: true,
    similar: ["beef-bone-in", "lean-meat", "boneless-beef"]
  },

  "pure-fat-milk": {
    name: "Pure Fat Milk",
    price: 125,
    unit: "Ltr",
    image: "images/milk.jpg",
    description: "Fresh pure fat milk collected from trusted sources, suitable for drinking, tea, desserts and daily nutrition.",
    category: "milk",
    categoryLabel: "Milk",
    tags: ["Milk", "Recommended"],
    similarText: "Similar: Eggs, Vitamin-E Eggs",
    recommended: true,
    bestSelling: false,
    similar: ["eggs", "vitamin-e-eggs", "sonali-murgi"]
  },

  eggs: {
    name: "Eggs",
    price: 12,
    unit: "pcs",
    image: "images/eggs.jpg",
    description: "Fresh eggs for everyday nutrition, breakfast, baking and family meals.",
    category: "eggs",
    categoryLabel: "Eggs",
    tags: ["Eggs", "Recommended"],
    similarText: "Similar: Vitamin-E Eggs, Pure Fat Milk",
    recommended: true,
    bestSelling: false,
    similar: ["vitamin-e-eggs", "pure-fat-milk", "sonali-murgi"]
  },

  "vitamin-e-eggs": {
    name: "Vitamin-E Eggs",
    price: 13.5,
    unit: "pcs",
    image: "images/vitamin-e-eggs.jpg",
    description: "Nutritious Vitamin-E enriched eggs for a healthier daily diet and better food value.",
    category: "eggs",
    categoryLabel: "Eggs",
    tags: ["Eggs"],
    similarText: "Similar: Eggs, Pure Fat Milk",
    recommended: false,
    bestSelling: false,
    similar: ["eggs", "pure-fat-milk", "sonali-murgi"]
  },

  "sonali-murgi": {
    name: "Sonali Murgi",
    price: 490,
    unit: "kg",
    image: "images/sonali-murgi.jpg",
    description: "Fresh Sonali chicken for family cooking, curry, roast and traditional Bangladeshi meals.",
    category: "chicken",
    categoryLabel: "Chicken",
    tags: ["Chicken", "Highest Selling"],
    similarText: "Similar: Eggs, Protein Combo",
    recommended: false,
    bestSelling: true,
    similar: ["eggs", "vitamin-e-eggs", "pure-fat-milk"]
  }
};

function getElement(id) {
  return document.getElementById(id);
}

function createProductCard(key, product) {
  let tagHtml = "";

  for (let i = 0; i < product.tags.length; i++) {
    tagHtml += `<span>${product.tags[i]}</span>`;
  }

  return `
    <div class="product-card" data-name="${product.name.toLowerCase()}" data-category="${product.category}" onclick="openProductPage('${key}')">
      <div class="product-img">
        <img src="${product.image}" alt="${product.name}">
      </div>

      <div class="product-content">
        <div class="product-tags">${tagHtml}</div>

        <h3>${product.name}</h3>
        <p>${product.description.substring(0, 75)}...</p>
        <div class="similar-product">${product.similarText}</div>
        <strong>${product.price} BDT / ${product.unit}</strong>

        <button class="cart-btn" onclick="event.stopPropagation(); addToCart('${product.name}', ${product.price})">
          Add To Cart
        </button>
      </div>
    </div>
  `;
}

function renderProducts() {
  const allProducts = getElement("allProducts");
  const recommendedProducts = getElement("recommendedProducts");
  const bestSellingProducts = getElement("bestSellingProducts");

  if (!allProducts || !recommendedProducts || !bestSellingProducts) {
    return;
  }

  let allHtml = "";
  let recommendedHtml = "";
  let bestHtml = "";

  for (let key in productData) {
    const product = productData[key];
    const card = createProductCard(key, product);

    allHtml += card;

    if (product.recommended) {
      recommendedHtml += card;
    }

    if (product.bestSelling) {
      bestHtml += card;
    }
  }

  allProducts.innerHTML = allHtml;
  recommendedProducts.innerHTML = recommendedHtml;
  bestSellingProducts.innerHTML = bestHtml;
}

function handlePageView() {
  const params = new URLSearchParams(window.location.search);
  const productKey = params.get("product");

  const homePage = getElement("homePage");
  const productPage = getElement("productPage");

  if (!homePage || !productPage) {
    return;
  }

  if (productKey && productData[productKey]) {
    homePage.style.display = "none";
    productPage.style.display = "block";
    loadProductDetails(productKey);

    setTimeout(function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }, 100);
  } else {
    homePage.style.display = "block";
    productPage.style.display = "none";
  }

  updateCart();
}

function scrollToSection(sectionId) {
  const params = new URLSearchParams(window.location.search);

  if (params.has("product")) {
    window.location.href = "index.html#" + sectionId;
    return;
  }

  const section = getElement(sectionId);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth"
    });
  }
}

function goHome() {
  window.location.href = "index.html";
}

function goHomeProducts() {
  window.location.href = "index.html#products";
}

function goToCart() {
  window.location.href = "index.html#cart";
}

function openProductPage(productKey) {
  if (!productData[productKey]) {
    return;
  }

  window.location.href = "index.html?product=" + productKey;
}

function startTypingEffect() {
  const typingText = getElement("typingText");

  if (!typingText) {
    return;
  }

  const text = "Agrolink brings fresh meat, pure milk, eggs and chicken directly from trusted sources to your doorstep with care, hygiene and speed.";

  typingText.innerHTML = "";

  let index = 0;

  function typeEffect() {
    if (index < text.length) {
      typingText.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeEffect, 35);
    }
  }

  typeEffect();
}

function animateCounter(id, target, speed) {
  const element = getElement(id);

  if (!element) {
    return;
  }

  let count = 0;

  const interval = setInterval(function () {
    count++;

    if (id === "qualityCount") {
      element.innerHTML = count + "%";
    } else {
      element.innerHTML = count + "+";
    }

    if (count >= target) {
      clearInterval(interval);
    }
  }, speed);
}

function startCounters() {
  animateCounter("ordersCount", 1200, 2);
  animateCounter("productsCount", 25, 50);
  animateCounter("qualityCount", 100, 20);
}

function loadProductDetails(productKey) {
  const product = productData[productKey];

  const detailImage = getElement("detailImage");
  const detailName = getElement("detailName");
  const detailDescription = getElement("detailDescription");
  const detailPrice = getElement("detailPrice");
  const detailQuantity = getElement("detailQuantity");

  if (!product || !detailImage || !detailName || !detailDescription || !detailPrice || !detailQuantity) {
    return;
  }

  detailImage.src = product.image;
  detailImage.alt = product.name;
  detailName.innerHTML = product.name;
  detailDescription.innerHTML = product.description;
  detailPrice.innerHTML = product.price + " BDT / " + product.unit;

  detailQuantity.value = 1;
  detailQuantity.setAttribute("data-product", productKey);

  loadSimilarProducts(product.similar);
}

function loadSimilarProducts(similarList) {
  const similarProductsBox = getElement("similarProducts");

  if (!similarProductsBox || !Array.isArray(similarList)) {
    return;
  }

  let html = "";

  for (let i = 0; i < similarList.length; i++) {
    const key = similarList[i];
    const product = productData[key];

    if (product) {
      html += createProductCard(key, product);
    }
  }

  similarProductsBox.innerHTML = html;
}

let cart = [];

function loadCart() {
  const savedCart = localStorage.getItem("agrolinkCart");

  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (error) {
      cart = [];
      localStorage.removeItem("agrolinkCart");
    }
  }
}

function saveCart() {
  localStorage.setItem("agrolinkCart", JSON.stringify(cart));
}

function addToCart(productName, price, showAlert = true) {
  cart.push({
    name: productName,
    price: Number(price)
  });

  saveCart();
  updateCart();

  if (showAlert) {
    alert(productName + " added to cart. Continue shopping.");
  }
}

function addDetailProductToCart() {
  const quantityInput = getElement("detailQuantity");

  if (!quantityInput) {
    return;
  }

  const productKey = quantityInput.getAttribute("data-product");
  const product = productData[productKey];

  if (!product) {
    return;
  }

  let quantity = Number(quantityInput.value);

  if (quantity <= 0 || isNaN(quantity)) {
    quantity = 1;
    quantityInput.value = 1;
  }

  addToCart(product.name + " x " + quantity, product.price * quantity, false);

  const cartMessage = getElement("cartMessage");

  if (cartMessage) {
    cartMessage.style.display = "block";

    setTimeout(function () {
      cartMessage.style.display = "none";
    }, 2500);
  }
}

function updateCart() {
  const cartItems = getElement("cartItems");
  const cartTotal = getElement("cartTotal");

  if (!cartItems || !cartTotal) {
    return;
  }

  if (cart.length === 0) {
    cartItems.innerHTML = "No product added yet.";
    cartTotal.innerHTML = "Total: 0 BDT";
    return;
  }

  let html = "";
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    html += `
      <div class="cart-row">
        <span>${i + 1}. ${cart[i].name}</span>
        <span>${cart[i].price === 0 ? "Custom Price" : cart[i].price + " BDT"}</span>
      </div>
    `;

    if (cart[i].price !== 0) {
      total += cart[i].price;
    }
  }

  cartItems.innerHTML = html;
  cartTotal.innerHTML = "Total: " + total + " BDT";
}

function calculatePrice() {
  const productPrice = getElement("productName");
  const quantity = getElement("quantity");
  const result = getElement("priceResult");

  if (!productPrice || !quantity || !result) {
    return;
  }

  if (productPrice.value === "" || quantity.value === "" || Number(quantity.value) <= 0) {
    result.innerHTML = "Estimated Product Cost: 0 BDT";
    return;
  }

  const total = Number(productPrice.value) * Number(quantity.value);

  result.innerHTML = "Estimated Product Cost: " + total + " BDT";
}

function submitOrder() {
  const name = getElement("name");
  const phone = getElement("phone");
  const address = getElement("address");
  const product = getElement("productName");
  const quantity = getElement("quantity");

  if (!name || !phone || !address || !product || !quantity) {
    return;
  }

  if (
    name.value.trim() === "" ||
    phone.value.trim() === "" ||
    address.value.trim() === "" ||
    product.value === "" ||
    quantity.value.trim() === ""
  ) {
    alert("Please fill all required order information.");
    return;
  }

  alert("Order submitted successfully! Your Order ID is AG1234. Agrolink will contact you soon.");
}

function sendToWhatsApp() {
  const name = getElement("name");
  const phone = getElement("phone");
  const address = getElement("address");
  const productSelect = getElement("productName");
  const quantity = getElement("quantity");
  const details = getElement("details");
  const price = getElement("priceResult");

  if (!name || !phone || !address || !productSelect || !quantity || !details || !price) {
    return;
  }

  if (
    name.value.trim() === "" ||
    phone.value.trim() === "" ||
    address.value.trim() === "" ||
    productSelect.value === "" ||
    quantity.value.trim() === ""
  ) {
    alert("Please fill all order details before sending to WhatsApp.");
    return;
  }

  const productText = productSelect.options[productSelect.selectedIndex].text;

  const message =
    "New Agrolink Order\n\n" +
    "Name: " + name.value.trim() + "\n" +
    "Phone: " + phone.value.trim() + "\n" +
    "Address: " + address.value.trim() + "\n" +
    "Product: " + productText + "\n" +
    "Quantity: " + quantity.value.trim() + "\n" +
    "Note: " + details.value.trim() + "\n" +
    price.innerText;

  const whatsappNumber = "8801768671171";

  window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank");
}

function confirmCheckout() {
  const trxId = getElement("trxId");

  if (!trxId) {
    return;
  }

  if (cart.length === 0) {
    alert("Please add a product to cart first.");
    return;
  }

  if (trxId.value.trim() === "") {
    alert("Please input your TRX ID.");
    return;
  }

  alert("Checkout submitted successfully. Customer will get a confirmation mail in 5-6 hours.");
}

function submitPreOrder() {
  const name = getElement("preName");
  const phone = getElement("prePhone");
  const product = getElement("preProduct");
  const date = getElement("preDate");
  const note = getElement("preNote");

  if (!name || !phone || !product || !date || !note) {
    return;
  }

  if (
    name.value.trim() === "" ||
    phone.value.trim() === "" ||
    product.value === "" ||
    date.value === ""
  ) {
    alert("Please fill all required pre-order information.");
    return;
  }

  const whatsappNumber = "8801768671171";

  const message =
    "New Agrolink Pre-Order\n\n" +
    "Name: " + name.value.trim() + "\n" +
    "Phone: " + phone.value.trim() + "\n" +
    "Product: " + product.value + "\n" +
    "Preferred Date: " + date.value + "\n" +
    "Note: " + note.value.trim();

  window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank");
}

function searchProducts() {
  const searchInput = getElement("searchInput");

  if (!searchInput) {
    return;
  }

  const input = searchInput.value.toLowerCase();
  const products = document.querySelectorAll("#products .product-card");

  products.forEach(function (product) {
    const name = product.getAttribute("data-name") || "";
    const category = product.getAttribute("data-category") || "";

    if (name.includes(input) || category.includes(input)) {
      product.classList.remove("hidden-product");
    } else {
      product.classList.add("hidden-product");
    }
  });
}

function filterProducts(categoryName) {
  const params = new URLSearchParams(window.location.search);

  if (params.has("product")) {
    window.location.href = "index.html#products";
    return;
  }

  scrollToSection("products");

  setTimeout(function () {
    const products = document.querySelectorAll("#products .product-card");
    const searchInput = getElement("searchInput");

    if (searchInput) {
      searchInput.value = categoryName;
    }

    products.forEach(function (product) {
      const category = product.getAttribute("data-category") || "";

      if (category === categoryName) {
        product.classList.remove("hidden-product");
      } else {
        product.classList.add("hidden-product");
      }
    });
  }, 400);
}

function resetProducts() {
  const products = document.querySelectorAll("#products .product-card");
  const searchInput = getElement("searchInput");

  if (searchInput) {
    searchInput.value = "";
  }

  products.forEach(function (product) {
    product.classList.remove("hidden-product");
  });
}

function openWhatsApp() {
  const whatsappNumber = "8801768671171";
  const message = "Hello Agrolink, I want to order fresh products.";

  window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank");
}

function composeEmail() {
  const name = getElement("contactName");
  const email = getElement("contactEmail");
  const subject = getElement("contactSubject");
  const message = getElement("contactMessage");

  if (!name || !email || !subject || !message) {
    return;
  }

  if (
    name.value.trim() === "" ||
    email.value.trim() === "" ||
    subject.value.trim() === "" ||
    message.value.trim() === ""
  ) {
    alert("Please fill all contact form fields.");
    return;
  }

  const to = "agrolink.ccip@gmail.com";
  const emailSubject = encodeURIComponent(subject.value.trim());

  const emailBody = encodeURIComponent(
    "Name: " + name.value.trim() + "\n" +
    "Email: " + email.value.trim() + "\n\n" +
    "Message:\n" + message.value.trim()
  );

  window.location.href = "mailto:" + to + "?subject=" + emailSubject + "&body=" + emailBody;
}

function composeWhatsApp() {
  const name = getElement("contactName");
  const email = getElement("contactEmail");
  const subject = getElement("contactSubject");
  const message = getElement("contactMessage");

  if (!name || !email || !subject || !message) {
    return;
  }

  if (
    name.value.trim() === "" ||
    email.value.trim() === "" ||
    subject.value.trim() === "" ||
    message.value.trim() === ""
  ) {
    alert("Please fill all contact form fields.");
    return;
  }

  const whatsappNumber = "8801768671171";

  const whatsappMessage =
    "Agrolink Contact Message\n\n" +
    "Name: " + name.value.trim() + "\n" +
    "Email: " + email.value.trim() + "\n" +
    "Subject: " + subject.value.trim() + "\n\n" +
    "Message:\n" + message.value.trim();

  window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(whatsappMessage), "_blank");
}

function toggleChat() {
  const chatBox = getElement("chatBox");

  if (!chatBox) {
    return;
  }

  chatBox.style.display = chatBox.style.display === "block" ? "none" : "block";
}

/* Sign In */

function openSignInModal() {
  const modal = getElement("signinModal");

  if (modal) {
    modal.style.display = "flex";
  }
}

function closeSignInModal() {
  const modal = getElement("signinModal");

  if (modal) {
    modal.style.display = "none";
  }
}

function showEmailSignIn() {
  getElement("emailSignIn").classList.remove("hidden-signin");
  getElement("phoneSignIn").classList.add("hidden-signin");

  getElement("emailTab").classList.add("active");
  getElement("phoneTab").classList.remove("active");

  hideSignInMessage();
}

function showPhoneSignIn() {
  getElement("emailSignIn").classList.add("hidden-signin");
  getElement("phoneSignIn").classList.remove("hidden-signin");

  getElement("emailTab").classList.remove("active");
  getElement("phoneTab").classList.add("active");

  hideSignInMessage();
}

function showSignInMessage(text) {
  const message = getElement("signinMessage");

  if (!message) {
    return;
  }

  message.innerHTML = text;
  message.style.display = "block";
}

function hideSignInMessage() {
  const message = getElement("signinMessage");

  if (message) {
    message.style.display = "none";
  }
}

function signInWithEmail() {
  const email = getElement("signinEmail");
  const password = getElement("signinPassword");

  if (!email || !password) {
    return;
  }

  if (email.value.trim() === "" || password.value.trim() === "") {
    showSignInMessage("Please enter your email and password.");
    return;
  }

  if (!email.value.includes("@")) {
    showSignInMessage("Please enter a valid email address.");
    return;
  }

  const user = {
    type: "email",
    value: email.value.trim()
  };

  localStorage.setItem("agrolinkUser", JSON.stringify(user));

  showSignInMessage("Sign in successful.");

  setTimeout(function () {
    closeSignInModal();
    checkUserLogin();
  }, 900);
}

function sendDemoOtp() {
  const phone = getElement("signinPhone");

  if (!phone) {
    return;
  }

  if (phone.value.trim() === "") {
    showSignInMessage("Please enter your phone number.");
    return;
  }

  showSignInMessage("Demo OTP sent. Use 1234 to sign in.");
}

function signInWithPhone() {
  const phone = getElement("signinPhone");
  const otp = getElement("signinOtp");

  if (!phone || !otp) {
    return;
  }

  if (phone.value.trim() === "" || otp.value.trim() === "") {
    showSignInMessage("Please enter phone number and OTP.");
    return;
  }

  if (otp.value.trim() !== "1234") {
    showSignInMessage("Invalid OTP. Demo OTP is 1234.");
    return;
  }

  const user = {
    type: "phone",
    value: phone.value.trim()
  };

  localStorage.setItem("agrolinkUser", JSON.stringify(user));

  showSignInMessage("Phone sign in successful.");

  setTimeout(function () {
    closeSignInModal();
    checkUserLogin();
  }, 900);
}

function checkUserLogin() {
  const userData = localStorage.getItem("agrolinkUser");
  const signinBtn = getElement("signinBtn");
  const logoutBtn = getElement("logoutBtn");

  if (!signinBtn || !logoutBtn) {
    return;
  }

  if (userData) {
    const user = JSON.parse(userData);

    signinBtn.innerHTML = user.type === "email" ? user.value : "User: " + user.value;
    logoutBtn.style.display = "inline-block";
  } else {
    signinBtn.innerHTML = "Sign In";
    logoutBtn.style.display = "none";
  }
}

function logoutUser() {
  localStorage.removeItem("agrolinkUser");
  checkUserLogin();
  alert("Logged out successfully.");
}

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(function (section) {
    const windowHeight = window.innerHeight;
    const revealTop = section.getBoundingClientRect().top;
    const revealPoint = 120;

    if (revealTop < windowHeight - revealPoint) {
      section.classList.add("active");
    }
  });
}

document.addEventListener("click", function (event) {
  const modal = getElement("signinModal");

  if (modal && event.target === modal) {
    closeSignInModal();
  }
});

document.addEventListener("DOMContentLoaded", function () {
  renderProducts();
  loadCart();
  handlePageView();
  startTypingEffect();
  startCounters();
  updateCart();
  revealOnScroll();
  checkUserLogin();
});

window.addEventListener("scroll", revealOnScroll);