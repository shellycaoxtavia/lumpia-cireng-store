import {
  PRODUCTS,
  COURIERS,
  PROMO_CODES,
  INITIAL_REVIEWS,
  STORE_INFO
} from "./data.js";

const STORAGE_KEYS = {
  CART: "cl_store_cart_v1",
  REVIEWS: "cl_store_reviews_v1",
  STOCK: "cl_store_stock_v1",
  SUBSCRIBERS: "cl_store_subscribers_v1"
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika storage diblokir oleh browser
  }
}

function buildInitialStock() {
  const map = {};
  for (const product of PRODUCTS) {
    map[product.id] = product.stock;
  }
  return map;
}

export const state = {
  activeCategory: "all",
  searchQuery: "",
  reviewFilter: "all",
  selectedOrderType: "fresh",
  selectedCourierId: COURIERS[0].id,
  selectedPaymentId: "qris",
  appliedPromoCode: null,
  cart: readStorage(STORAGE_KEYS.CART, []),
  reviews: readStorage(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS),
  stockMap: { ...buildInitialStock(), ...readStorage(STORAGE_KEYS.STOCK, {}) }
};

export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);
}

export function getProductStock(productId) {
  return Math.max(0, Number(state.stockMap[productId] ?? 0));
}

export function getFilteredProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const matchCategory =
      state.activeCategory === "all" || product.category === state.activeCategory;
    const matchQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchCategory && matchQuery;
  });
}

export function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return { ok: false, message: "Produk tidak ditemukan." };

  const available = getProductStock(productId);
  const existing = state.cart.find((item) => item.id === productId);
  const nextQty = (existing ? existing.qty : 0) + 1;

  if (available <= 0 || nextQty > available) {
    return {
      ok: false,
      message: `Stok ${product.name} saat ini tersisa ${available}.`
    };
  }

  if (existing) {
    existing.qty = nextQty;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }

  writeStorage(STORAGE_KEYS.CART, state.cart);
  return { ok: true, message: `${product.name} ditambahkan ke keranjang.` };
}

export function updateCartQty(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;

  const available = getProductStock(productId);
  const nextQty = item.qty + delta;

  if (nextQty <= 0) {
    removeFromCart(productId);
    return;
  }

  item.qty = Math.min(nextQty, available);
  writeStorage(STORAGE_KEYS.CART, state.cart);
}

export function removeFromCart(productId) {
  state.cart = state.cart.filter((entry) => entry.id !== productId);
  writeStorage(STORAGE_KEYS.CART, state.cart);
}

export function clearCart() {
  state.cart = [];
  state.appliedPromoCode = null;
  writeStorage(STORAGE_KEYS.CART, state.cart);
}

export function getCartDetails() {
  return state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return null;
      return {
        ...product,
        qty: entry.qty,
        lineTotal: product.price * entry.qty
      };
    })
    .filter(Boolean);
}

export function applyPromoCode(rawCode) {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    state.appliedPromoCode = null;
    return { ok: false, message: "Masukkan kode promo terlebih dahulu." };
  }

  const promo = PROMO_CODES[normalized];
  if (!promo) {
    return { ok: false, message: `Kode "${normalized}" tidak valid atau sudah berakhir.` };
  }

  const subtotal = getCartDetails().reduce((sum, item) => sum + item.lineTotal, 0);
  if (subtotal < promo.minSubtotal) {
    return {
      ok: false,
      message: `Minimal belanja ${formatRupiah(promo.minSubtotal)} untuk kode ${promo.code}.`
    };
  }

  state.appliedPromoCode = promo.code;
  return { ok: true, message: `Promo ${promo.code} berhasil diterapkan!` };
}

export function calculateTotals() {
  const items = getCartDetails();
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const courier = COURIERS.find((c) => c.id === state.selectedCourierId) || COURIERS[0];
  const baseShipping = items.length > 0 ? courier.cost : 0;

  let discount = 0;
  let shippingDiscount = 0;
  const promo = state.appliedPromoCode ? PROMO_CODES[state.appliedPromoCode] : null;

  if (promo && subtotal >= promo.minSubtotal) {
    if (promo.type === "percent") {
      discount = Math.round((subtotal * promo.value) / 100);
    } else if (promo.type === "shipping") {
      shippingDiscount = Math.min(baseShipping, promo.value);
    }
  } else if (promo && subtotal < promo.minSubtotal) {
    state.appliedPromoCode = null;
  }

  // Gratis ongkir otomatis khusus transaksi web >= Rp100.000
  if (subtotal >= STORE_INFO.freeShippingThreshold && baseShipping > 0) {
    shippingDiscount = Math.max(shippingDiscount, Math.min(baseShipping, 15000));
  }

  const finalShipping = Math.max(0, baseShipping - shippingDiscount);
  const total = Math.max(0, subtotal - discount + finalShipping);

  return {
    items,
    totalCount,
    subtotal,
    discount,
    baseShipping,
    shippingDiscount,
    finalShipping,
    total,
    courier,
    promo: state.appliedPromoCode ? PROMO_CODES[state.appliedPromoCode] : null
  };
}

export function commitOrderStock() {
  for (const item of state.cart) {
    const current = getProductStock(item.id);
    state.stockMap[item.id] = Math.max(0, current - item.qty);
  }
  writeStorage(STORAGE_KEYS.STOCK, state.stockMap);
}

export function addReview({ name, role, product, rating, comment }) {
  const newReview = {
    id: `rev-${Date.now()}`,
    name: name.trim(),
    role: role.trim() || "Pelanggan Web Resmi",
    product,
    rating: Number(rating),
    comment: comment.trim(),
    date: "Baru saja"
  };

  state.reviews = [newReview, ...state.reviews];
  writeStorage(STORAGE_KEYS.REVIEWS, state.reviews);
  return newReview;
}

export function getReviewStats() {
  const total = state.reviews.length;
  if (total === 0) {
    return { average: "5.0", total: 0 };
  }
  const sum = state.reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return {
    average: (sum / total).toFixed(1),
    total
  };
}

export function saveSubscriber(contact) {
  const list = readStorage(STORAGE_KEYS.SUBSCRIBERS, []);
  if (!list.includes(contact)) {
    list.push(contact);
    writeStorage(STORAGE_KEYS.SUBSCRIBERS, list);
  }
}
