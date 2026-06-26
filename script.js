const products = [
  {
    id: "orbit-airbuds",
    name: "Orbit AirBuds Pro",
    category: "audio",
    tag: "Best seller",
    price: 89,
    rating: "4.9/5",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=900&auto=format&fit=crop&q=80",
    description: "Compact earbuds with active noise cancellation, spatial audio, and a pocket-size charging case.",
    colors: ["Midnight", "Pearl", "Sky"],
    variants: ["Standard", "Wireless charging case"],
  },
  {
    id: "volt-core-30w",
    name: "VoltCore 30W Fast Charger",
    category: "power",
    tag: "Fast charge",
    price: 34,
    rating: "4.8/5",
    image: "https://images.unsplash.com/photo-1551601651-5e5b7e1c7f8c?w=900&auto=format&fit=crop&q=80",
    description: "A compact USB-C charger with intelligent heat control and optimized power delivery.",
    colors: ["White", "Graphite"],
    variants: ["1 Port", "2 Port"],
  },
  {
    id: "magshell-case",
    name: "MagShell Clear Case",
    category: "protection",
    tag: "New arrival",
    price: 26,
    rating: "4.7/5",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218d?w=900&auto=format&fit=crop&q=80",
    description: "Slim anti-yellowing case with raised edges and MagSafe-compatible ring alignment.",
    colors: ["Clear", "Smoke", "Rose"],
    variants: ["iPhone 15", "iPhone 15 Pro", "iPhone 15 Pro Max"],
  },
  {
    id: "grip-mini-stand",
    name: "GripMini Desk Stand",
    category: "mounts",
    tag: "Desk favorite",
    price: 29,
    rating: "4.8/5",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=900&auto=format&fit=crop&q=80",
    description: "Aluminium stand for calls, streaming, and hands-free desk setups with adjustable tilt.",
    colors: ["Black", "Silver"],
    variants: ["Compact", "Full tilt"],
  },
  {
    id: "battery-10000",
    name: "PocketVault 10K Power Bank",
    category: "power",
    tag: "Travel ready",
    price: 54,
    rating: "4.9/5",
    image: "https://images.unsplash.com/photo-1605597011220-5c4b9f3f79b5?w=900&auto=format&fit=crop&q=80",
    description: "Ultra-slim 10,000mAh battery with dual output, LED status, and airline-safe design.",
    colors: ["Black", "Sand"],
    variants: ["10K mAh", "20K mAh"],
  },
  {
    id: "titan-cable",
    name: "Titan Braid USB-C Cable",
    category: "power",
    tag: "Durable",
    price: 18,
    rating: "4.7/5",
    image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=900&auto=format&fit=crop&q=80",
    description: "Reinforced braided cable built for fast data transfer and everyday charging reliability.",
    colors: ["Black", "Navy", "Olive"],
    variants: ["1m", "2m", "3m"],
  },
];

const cart = loadCart();
const state = {
  filter: "all",
  query: "",
  modalProduct: null,
};

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const shippingCost = document.getElementById("shippingCost");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const checkoutButton = document.getElementById("checkoutButton");
const checkoutForm = document.getElementById("checkoutForm");
const contactForm = document.getElementById("contactForm");
const newsletterForm = document.getElementById("newsletterForm");
const toast = document.getElementById("toast");
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");
const addToCartButton = document.getElementById("addToCartButton");
const variantColor = document.getElementById("variantColor");
const variantCapacity = document.getElementById("variantCapacity");
const variantQty = document.getElementById("variantQty");
const modalTitle = document.getElementById("productModalTitle");
const modalImage = document.getElementById("modalImage");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalRating = document.getElementById("modalRating");
const modalCategory = document.getElementById("modalCategory");
const capacityWrap = document.getElementById("capacityWrap");
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.getElementById("primary-nav");

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("is-active"));
    button.classList.add("is-active");
    state.filter = button.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value.trim().toLowerCase();
  renderProducts();
});

cartButton.addEventListener("click", () => toggleDrawer(true));
closeCart.addEventListener("click", () => toggleDrawer(false));
checkoutButton.addEventListener("click", () => {
  toggleDrawer(false);
  document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
});
closeModal.addEventListener("click", () => toggleModal(false));
navToggle.addEventListener("click", () => {
  const open = primaryNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!cart.length) {
    notify("Add products to your cart before checking out.");
    toggleDrawer(true);
    return;
  }
  checkoutForm.reset();
  cart.length = 0;
  saveCart();
  renderCart();
  notify("Order placed successfully. Checkout flow completed.");
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.reset();
  notify("Thanks — your message has been sent.");
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  newsletterForm.reset();
  notify("You’re subscribed to PulseGear updates.");
});

addToCartButton.addEventListener("click", () => {
  const product = state.modalProduct;
  if (!product) return;
  addItemToCart(product, variantColor.value, variantCapacity.value, Number(variantQty.value || 1));
  toggleModal(false);
  toggleDrawer(true);
});

window.addEventListener("click", (event) => {
  if (event.target === cartDrawer) toggleDrawer(false);
  if (event.target === productModal) toggleModal(false);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    toggleDrawer(false);
    toggleModal(false);
  }
});

renderProducts();
renderCart();

function renderProducts() {
  const filtered = products.filter((product) => {
    const matchesFilter = state.filter === "all" || product.category === state.filter;
    const text = `${product.name} ${product.category} ${product.description} ${product.tag}`.toLowerCase();
    const matchesQuery = !state.query || text.includes(state.query);
    return matchesFilter && matchesQuery;
  });

  productGrid.innerHTML = filtered
    .map(
      (product) => `
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <div class="product-card-header">
            <div>
              <span class="tag">${product.tag}</span>
              <h3>${product.name}</h3>
              <p class="muted">${product.description}</p>
            </div>
            <strong class="price">$${product.price}</strong>
          </div>
          <div class="product-actions">
            <button class="button button-secondary button-compact" data-quick-view="${product.id}" type="button">Quick view</button>
            <button class="button button-primary button-compact" data-add="${product.id}" type="button">Add to cart</button>
          </div>
        </article>
      `
    )
    .join("");

  productGrid.querySelectorAll("[data-quick-view]").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.quickView));
  });

  productGrid.querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", () => {
      const product = products.find((item) => item.id === button.dataset.add);
      addItemToCart(product, product.colors[0], product.variants[0], 1);
      notify(`${product.name} added to cart.`);
    });
  });
}

function openModal(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  state.modalProduct = product;
  modalTitle.textContent = product.name;
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalDescription.textContent = product.description;
  modalPrice.textContent = `$${product.price}`;
  modalRating.textContent = product.rating;
  modalCategory.textContent = product.tag;

  variantColor.innerHTML = product.colors.map((color) => `<option value="${color}">${color}</option>`).join("");
  variantCapacity.innerHTML = product.variants.map((variant) => `<option value="${variant}">${variant}</option>`).join("");
  capacityWrap.style.display = product.variants.length ? "grid" : "none";
  variantQty.value = 1;

  toggleModal(true);
}

function toggleModal(open) {
  productModal.classList.toggle("is-open", open);
  productModal.setAttribute("aria-hidden", String(!open));
}

function toggleDrawer(open) {
  cartDrawer.classList.toggle("is-open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
}

function addItemToCart(product, color, variant, quantity) {
  const existing = cart.find(
    (item) => item.id === product.id && item.color === color && item.variant === variant
  );
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      color,
      variant,
      quantity,
    });
  }
  saveCart();
  renderCart();
}

function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!cart.length) {
    cartItems.innerHTML = `<p>Your cart is empty. Add a product to begin checkout.</p>`;
  } else {
    cartItems.innerHTML = cart
      .map(
        (item, index) => `
          <article class="cart-item">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <div>
              <h4>${item.name}</h4>
              <p>${item.color} · ${item.variant}</p>
              <p>$${item.price.toFixed(2)}</p>
            </div>
            <div class="quantity-controls">
              <button type="button" data-decrease="${index}" aria-label="Decrease quantity">−</button>
              <strong>${item.quantity}</strong>
              <button type="button" data-increase="${index}" aria-label="Increase quantity">+</button>
            </div>
          </article>
        `
      )
      .join("");

    cartItems.querySelectorAll("[data-increase]").forEach((button) => {
      button.addEventListener("click", () => {
        cart[Number(button.dataset.increase)].quantity += 1;
        saveCart();
        renderCart();
      });
    });

    cartItems.querySelectorAll("[data-decrease]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = cart[Number(button.dataset.decrease)];
        item.quantity -= 1;
        if (item.quantity <= 0) {
          cart.splice(Number(button.dataset.decrease), 1);
        }
        saveCart();
        renderCart();
      });
    });
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 60 || subtotal === 0 ? 0 : 7.5;
  const total = subtotal + shipping;

  cartSubtotal.textContent = formatCurrency(subtotal);
  shippingCost.textContent = formatCurrency(shipping);
  cartTotal.textContent = formatCurrency(total);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function saveCart() {
  localStorage.setItem("pulsegear-cart", JSON.stringify(cart));
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("pulsegear-cart")) || [];
  } catch {
    return [];
  }
}

let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("is-showing");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-showing"), 2200);
}
