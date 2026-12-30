"use strict";

const FREE_SHIPPING_THRESHOLD = 100;
const SHIPPING_FEE = 8;
const CART_STORAGE_KEY = "shop_starter_cart_v1";

const PRODUCTS = [
  {
    id: "everyday-tote",
    name: "Canvas Everyday Tote",
    category: "Accessories",
    price: 42,
    rating: 4.8,
    reviews: 124,
    badge: "Bestseller",
    tint: "#e8efe9",
    description:
      "Heavyweight 14oz organic cotton tote with reinforced straps and an interior zip pocket for daily carry.",
    highlights: ["14oz organic cotton canvas", "Fits up to a 16-inch laptop", "Interior zip pocket & key loop"],
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 42V32a16 16 0 0 1 32 0v10" stroke="#1f3a35" stroke-width="5" stroke-linecap="round"/>
      <rect x="26" y="42" width="68" height="60" rx="8" fill="#f7f5ee" stroke="#1f3a35" stroke-width="4"/>
      <path d="M40 60h40" stroke="#0f766e" stroke-width="3" stroke-linecap="round"/>
      <rect x="48" y="68" width="24" height="16" rx="3" fill="#0f766e" fill-opacity="0.18"/>
    </svg>`,
  },
  {
    id: "merino-crew",
    name: "Relaxed Merino Crewneck",
    category: "Apparel",
    price: 88,
    rating: 4.9,
    reviews: 91,
    badge: "Featured",
    tint: "#efeae3",
    description:
      "Breathable, temperature-regulating merino blend knit with a clean drape designed for year-round layering.",
    highlights: ["Extra-fine merino wool blend", "Naturally odor resistant", "Ribbed collar, cuffs, and hem"],
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 28 18 42l12 18 10-8v44h40V52l10 8 12-18-18-14-12 6a14 14 0 0 1-24 0l-12-6Z" fill="#2f3a3b" stroke="#18181b" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M48 34c4 6 20 6 24 0" stroke="#faf9f6" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: "stoneware-mug",
    name: "Speckled Stoneware Mug Set",
    category: "Home",
    price: 36,
    rating: 4.7,
    reviews: 67,
    badge: "Set of 2",
    tint: "#f4ece4",
    description:
      "Wheel-thrown inspired ceramic mugs finished in a satin matte glaze that keeps morning coffee warmer longer.",
    highlights: ["Set of two 12oz mugs", "Dishwasher & microwave safe", "Chip-resistant matte glaze"],
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="42" width="50" height="52" rx="10" fill="#d9cfc3" stroke="#3f3a34" stroke-width="4"/>
      <path d="M78 52h9a11 11 0 0 1 0 22h-9" stroke="#3f3a34" stroke-width="4" stroke-linecap="round"/>
      <path d="M44 30c0-5 5-5 5-10M56 30c0-5 5-5 5-10" stroke="#0f766e" stroke-width="3" stroke-linecap="round"/>
      <circle cx="42" cy="64" r="2" fill="#3f3a34"/>
      <circle cx="62" cy="74" r="2" fill="#3f3a34"/>
      <circle cx="52" cy="56" r="1.5" fill="#3f3a34"/>
    </svg>`,
  },
  {
    id: "desk-lamp",
    name: "Arc Matte Desk Lamp",
    category: "Tech",
    price: 112,
    rating: 4.9,
    reviews: 53,
    badge: "Featured",
    tint: "#e6eef0",
    description:
      "Adjustable warm-to-daylight LED task lamp with a weighted aluminum base and flicker-free diffuser.",
    highlights: ["3 color temperatures (2700K–5000K)", "Stepless touch dimmer", "Powder-coated aluminum frame"],
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M42 96h36" stroke="#18181b" stroke-width="5" stroke-linecap="round"/>
      <path d="M56 96V64l18-26" stroke="#18181b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M58 32c14-8 32-2 36 14L62 50c-6-6-8-14-4-18Z" fill="#0f766e" stroke="#18181b" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M74 58l4 10M84 56l6 9M66 56l-2 9" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: "canvas-sneaker",
    name: "Low-Top Court Sneaker",
    category: "Apparel",
    price: 96,
    rating: 4.6,
    reviews: 148,
    badge: "New",
    tint: "#edf0f3",
    description:
      "Clean everyday silhouette featuring recycled cotton uppers, cushioned cork insoles, and natural rubber soles.",
    highlights: ["Recycled cotton canvas upper", "Removable cushioned cork footbed", "Vulcanized natural rubber outsole"],
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 76c0-10 8-22 18-30l18 14c12 8 28 10 42 10 6 0 10 4 10 10v8H18V76Z" fill="#faf9f6" stroke="#18181b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M18 82h88" stroke="#0f766e" stroke-width="4"/>
      <path d="M44 52l6 4M52 58l6 4" stroke="#18181b" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: "wireless-charger",
    name: "Minimalist Charging Pad",
    category: "Tech",
    price: 49,
    rating: 4.5,
    reviews: 82,
    badge: "USB-C",
    tint: "#eaecef",
    description:
      "Compact 15W wireless charger wrapped in soft fabric with an anti-slip silicone ring and braided USB-C cable.",
    highlights: ["Up to 15W fast wireless charging", "Includes 1.5m braided USB-C cable", "Low-glare standby indicator"],
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="68" rx="38" ry="20" fill="#27272a" stroke="#18181b" stroke-width="3.5"/>
      <ellipse cx="60" cy="64" rx="32" ry="15" fill="#3f3f46"/>
      <path d="M62 46 52 63h9l-3 15 11-18h-9l2-14Z" fill="#2dd4bf"/>
    </svg>`,
  },
  {
    id: "linen-throw",
    name: "Washed Linen Throw Blanket",
    category: "Home",
    price: 74,
    rating: 4.8,
    reviews: 44,
    badge: "Organic",
    tint: "#f2efe6",
    description:
      "Garment-washed European flax linen throw that softens with every wash—ideal for sofas and reading chairs.",
    highlights: ["100% European flax linen", "Generous 50\" × 70\" size", "Hand-knotted edge fringe"],
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="34" width="72" height="52" rx="8" fill="#c9b89d" stroke="#3f3a34" stroke-width="3.5"/>
      <path d="M24 52h72M24 68h72" stroke="#faf9f6" stroke-width="3"/>
      <path d="M32 86v10M44 86v10M56 86v10M68 86v10M80 86v10M88 86v10" stroke="#3f3a34" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: "insulated-bottle",
    name: "Insulated Steel Flask",
    category: "Accessories",
    price: 34,
    rating: 4.7,
    reviews: 205,
    badge: "Bestseller",
    tint: "#e6f2ef",
    description:
      "Double-wall vacuum-insulated 20oz bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    highlights: ["BPA-free 18/8 stainless steel", "Leakproof carry loop cap", "Fits standard cup holders"],
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="20" width="28" height="12" rx="4" fill="#18181b"/>
      <rect x="42" y="32" width="36" height="66" rx="10" fill="#0f766e" stroke="#18181b" stroke-width="3.5"/>
      <path d="M52 44v40" stroke="#ffffff" stroke-opacity="0.35" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },
];

const state = {
  category: "All",
  search: "",
  sort: "featured",
  cart: loadCart(),
  activeProductId: null,
};

const els = {
  productGrid: document.getElementById("product-grid"),
  emptyState: document.getElementById("empty-state"),
  catalogHeading: document.getElementById("catalog-heading"),
  resultCount: document.getElementById("result-count"),
  categoryTabs: document.getElementById("category-tabs"),
  searchInput: document.getElementById("search-input"),
  sortSelect: document.getElementById("sort-select"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  heroFeaturedBtn: document.getElementById("hero-featured-btn"),
  cartToggle: document.getElementById("cart-toggle"),
  cartClose: document.getElementById("cart-close"),
  cartDrawer: document.getElementById("cart-drawer"),
  cartBackdrop: document.getElementById("cart-backdrop"),
  cartCount: document.getElementById("cart-count"),
  drawerCount: document.getElementById("drawer-count"),
  cartItems: document.getElementById("cart-items"),
  cartSubtotal: document.getElementById("cart-subtotal"),
  cartShipping: document.getElementById("cart-shipping"),
  cartTotal: document.getElementById("cart-total"),
  shippingText: document.getElementById("shipping-text"),
  shippingProgress: document.getElementById("shipping-progress"),
  checkoutBtn: document.getElementById("checkout-btn"),
  clearCartBtn: document.getElementById("clear-cart-btn"),
  productModal: document.getElementById("product-modal"),
  modalBackdrop: document.getElementById("modal-backdrop"),
  modalClose: document.getElementById("modal-close"),
  modalMedia: document.getElementById("modal-media"),
  modalCategory: document.getElementById("modal-category"),
  modalTitle: document.getElementById("modal-title"),
  modalPrice: document.getElementById("modal-price"),
  modalRating: document.getElementById("modal-rating"),
  modalDesc: document.getElementById("modal-desc"),
  modalHighlights: document.getElementById("modal-highlights"),
  modalAddBtn: document.getElementById("modal-add-btn"),
  checkoutModal: document.getElementById("checkout-modal"),
  checkoutBackdrop: document.getElementById("checkout-backdrop"),
  checkoutSummary: document.getElementById("checkout-summary"),
  checkoutDoneBtn: document.getElementById("checkout-done-btn"),
  toast: document.getElementById("toast"),
  year: document.getElementById("year"),
};

let toastTimer = null;

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota/privacy errors
  }
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((item) => {
    const matchesCategory = state.category === "All" || item.category === state.category;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  switch (state.sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      list = [...list].sort((a, b) => b.rating - a.rating);
      break;
    default:
      list = [...list].sort((a, b) => (b.badge === "Featured") - (a.badge === "Featured"));
      break;
  }

  return list;
}

function renderCatalog() {
  const list = getFilteredProducts();
  els.catalogHeading.textContent = state.category === "All" ? "All Products" : state.category;
  els.resultCount.textContent = `Showing ${list.length} ${list.length === 1 ? "item" : "items"}`;

  if (list.length === 0) {
    els.productGrid.innerHTML = "";
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");
  els.productGrid.innerHTML = list
    .map(
      (product) => `
      <article class="product-card">
        <button
          type="button"
          class="product-media"
          style="background:${product.tint}"
          data-quick-view="${product.id}"
          aria-label="View details for ${product.name}"
        >
          <span class="badge">${product.badge}</span>
          ${product.svg}
        </button>
        <div class="product-body">
          <div class="product-top">
            <span>${product.category}</span>
            <span class="rating">★ ${product.rating.toFixed(1)}</span>
          </div>
          <h3 class="product-title">
            <button type="button" data-quick-view="${product.id}">${product.name}</button>
          </h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-footer">
            <span class="price">${formatCurrency(product.price)}</span>
            <button type="button" class="add-btn" data-add-id="${product.id}">+ Add</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function getCartEntries() {
  return Object.entries(state.cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      return product && qty > 0 ? { product, qty } : null;
    })
    .filter(Boolean);
}

function renderCart() {
  const entries = getCartEntries();
  const totalCount = entries.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
  const qualifiesFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = subtotal === 0 || qualifiesFree ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  els.cartCount.textContent = String(totalCount);
  els.drawerCount.textContent = `(${totalCount})`;
  els.cartSubtotal.textContent = formatCurrency(subtotal);
  els.cartShipping.textContent = subtotal === 0 ? "$0.00" : qualifiesFree ? "Free" : formatCurrency(shipping);
  els.cartTotal.textContent = formatCurrency(total);
  els.checkoutBtn.disabled = entries.length === 0;
  els.shippingProgress.style.width = `${pct}%`;

  if (subtotal === 0) {
    els.shippingText.textContent = `Free shipping on orders over ${formatCurrency(FREE_SHIPPING_THRESHOLD)}.`;
  } else if (qualifiesFree) {
    els.shippingText.textContent = "You unlocked free standard shipping!";
  } else {
    els.shippingText.textContent = `Add ${formatCurrency(remaining)} more for free shipping.`;
  }

  if (entries.length === 0) {
    els.cartItems.innerHTML = `<p class="cart-empty">Your cart is empty. Add an item to get started.</p>`;
    return;
  }

  els.cartItems.innerHTML = entries
    .map(
      ({ product, qty }) => `
      <div class="cart-item">
        <div class="cart-thumb" style="background:${product.tint}">${product.svg}</div>
        <div>
          <p class="cart-item-title">${product.name}</p>
          <p class="cart-item-price">${formatCurrency(product.price)} each</p>
          <div class="qty-row">
            <button type="button" class="qty-btn" data-qty-id="${product.id}" data-qty-delta="-1" aria-label="Decrease quantity of ${product.name}">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${product.id}" data-qty-delta="1" aria-label="Increase quantity of ${product.name}">+</button>
          </div>
        </div>
        <button type="button" class="remove-btn" data-remove-id="${product.id}" aria-label="Remove ${product.name}">Remove</button>
      </div>
    `
    )
    .join("");
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.cart[productId] = (state.cart[productId] || 0) + 1;
  saveCart();
  renderCart();
  showToast(`Added ${product.name} to cart`);
}

function updateQty(productId, delta) {
  const next = (state.cart[productId] || 0) + delta;
  if (next <= 0) {
    delete state.cart[productId];
  } else {
    state.cart[productId] = next;
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  delete state.cart[productId];
  saveCart();
  renderCart();
}

function clearCart() {
  state.cart = {};
  saveCart();
  renderCart();
}

function openCart() {
  els.cartBackdrop.classList.remove("hidden");
  els.cartDrawer.classList.add("open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  els.cartToggle.setAttribute("aria-expanded", "true");
}

function closeCart() {
  els.cartBackdrop.classList.add("hidden");
  els.cartDrawer.classList.remove("open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.cartToggle.setAttribute("aria-expanded", "false");
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.activeProductId = productId;
  els.modalMedia.style.background = product.tint;
  els.modalMedia.innerHTML = product.svg;
  els.modalCategory.textContent = product.category;
  els.modalTitle.textContent = product.name;
  els.modalPrice.textContent = formatCurrency(product.price);
  els.modalRating.textContent = `★ ${product.rating.toFixed(1)} (${product.reviews} reviews)`;
  els.modalDesc.textContent = product.description;
  els.modalHighlights.innerHTML = product.highlights.map((item) => `<li>${item}</li>`).join("");
  els.productModal.classList.remove("hidden");
}

function closeQuickView() {
  state.activeProductId = null;
  els.productModal.classList.add("hidden");
}

function handleCheckout() {
  const entries = getCartEntries();
  if (entries.length === 0) return;
  const totalCount = entries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const orderId = `SHP-${Math.floor(100000 + Math.random() * 900000)}`;

  els.checkoutSummary.textContent = `Order ${orderId} · ${totalCount} ${totalCount === 1 ? "item" : "items"} totaling ${formatCurrency(subtotal + shipping)}. This is a demo storefront—no payment was charged.`;
  clearCart();
  closeCart();
  els.checkoutModal.classList.remove("hidden");
}

function closeCheckoutModal() {
  els.checkoutModal.classList.add("hidden");
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2200);
}

function bindEvents() {
  els.categoryTabs.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    document.querySelectorAll(".cat-tab").forEach((tab) => {
      tab.classList.toggle("active", tab === btn);
    });
    renderCatalog();
  });

  els.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderCatalog();
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.category = "All";
    state.search = "";
    state.sort = "featured";
    els.searchInput.value = "";
    els.sortSelect.value = "featured";
    document.querySelectorAll(".cat-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.category === "All");
    });
    renderCatalog();
  });

  els.heroFeaturedBtn.addEventListener("click", () => {
    state.category = "All";
    state.sort = "featured";
    els.sortSelect.value = "featured";
    document.querySelectorAll(".cat-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.category === "All");
    });
    renderCatalog();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  els.productGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.dataset.addId);
      return;
    }
    const quickViewBtn = event.target.closest("[data-quick-view]");
    if (quickViewBtn) {
      openQuickView(quickViewBtn.dataset.quickView);
    }
  });

  els.cartToggle.addEventListener("click", openCart);
  els.cartClose.addEventListener("click", closeCart);
  els.cartBackdrop.addEventListener("click", closeCart);

  els.cartItems.addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("[data-qty-id]");
    if (qtyBtn) {
      updateQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
      return;
    }
    const removeBtn = event.target.closest("[data-remove-id]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.removeId);
    }
  });

  els.clearCartBtn.addEventListener("click", clearCart);
  els.checkoutBtn.addEventListener("click", handleCheckout);

  els.modalClose.addEventListener("click", closeQuickView);
  els.modalBackdrop.addEventListener("click", closeQuickView);
  els.modalAddBtn.addEventListener("click", () => {
    if (state.activeProductId) {
      addToCart(state.activeProductId);
      closeQuickView();
    }
  });

  els.checkoutBackdrop.addEventListener("click", closeCheckoutModal);
  els.checkoutDoneBtn.addEventListener("click", closeCheckoutModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeQuickView();
      closeCart();
      closeCheckoutModal();
    }
  });
}

els.year.textContent = String(new Date().getFullYear());
renderCatalog();
renderCart();
bindEvents();
