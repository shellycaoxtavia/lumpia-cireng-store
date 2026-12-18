import {
  PRODUCTS,
  ORDER_TYPES,
  COURIERS,
  PAYMENT_METHODS,
  STORE_INFO
} from "./data.js";
import {
  state,
  formatRupiah,
  getProductStock,
  getFilteredProducts,
  addToCart,
  updateCartQty,
  removeFromCart,
  clearCart,
  applyPromoCode,
  calculateTotals,
  commitOrderStock,
  addReview,
  getReviewStats,
  saveSubscriber
} from "./store.js";

const el = {
  catalogGrid: document.getElementById("catalogGrid"),
  catalogSearch: document.getElementById("catalogSearch"),
  filterPills: document.querySelectorAll(".filter-pill[data-category]"),
  cartCountBadge: document.getElementById("cartCountBadge"),
  floatingCartBtn: document.getElementById("floatingCartBtn"),
  floatingCartCount: document.getElementById("floatingCartCount"),
  floatingCartTotal: document.getElementById("floatingCartTotal"),
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  checkoutForm: document.getElementById("checkoutForm"),
  orderTypeGrid: document.getElementById("orderTypeGrid"),
  promoInput: document.getElementById("promoInput"),
  applyPromoBtn: document.getElementById("applyPromoBtn"),
  promoFeedback: document.getElementById("promoFeedback"),
  courierSelect: document.getElementById("courierSelect"),
  paymentOptions: document.getElementById("paymentOptions"),
  checkoutSummary: document.getElementById("checkoutSummary"),
  freeShippingHint: document.getElementById("freeShippingHint"),
  orderViaWaBtn: document.getElementById("orderViaWaBtn"),
  paymentModal: document.getElementById("paymentModal"),
  paymentModalBody: document.getElementById("paymentModalBody"),
  closePaymentModal: document.getElementById("closePaymentModal"),
  ratingSummaryCard: document.getElementById("ratingSummaryCard"),
  reviewsList: document.getElementById("reviewsList"),
  reviewForm: document.getElementById("reviewForm"),
  revProduct: document.getElementById("revProduct"),
  starPicker: document.getElementById("starPicker"),
  reviewFilters: document.querySelectorAll("[data-review-filter]"),
  newsletterForm: document.getElementById("newsletterForm"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  mainNav: document.getElementById("mainNav"),
  toast: document.getElementById("toast")
};

let selectedRating = 5;
let toastTimer = null;

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildImageFallbackDataUri(label) {
  const safeLabel = escapeHtml((label || "Cireng & Lumpia").slice(0, 32));
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" role="img" aria-label="${safeLabel}">
      <rect width="640" height="400" fill="#fef0db"/>
      <rect x="20" y="20" width="600" height="360" rx="18" fill="#fffbf5" stroke="#eadbc8" stroke-width="4" stroke-dasharray="10 8"/>
      <circle cx="320" cy="162" r="46" fill="#fef0db" stroke="#d97706" stroke-width="4"/>
      <path d="M294 172c10-22 42-22 52 0" fill="none" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>
      <circle cx="308" cy="150" r="5" fill="#d97706"/>
      <circle cx="332" cy="150" r="5" fill="#d97706"/>
      <text x="320" y="246" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#b45309">${safeLabel}</text>
      <text x="320" y="278" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#57534e">Foto sedang disiapkan</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function applyImageFallback(img) {
  if (!img || img.tagName !== "IMG" || img.dataset.fallbackApplied === "true") return;
  img.dataset.fallbackApplied = "true";
  img.src = buildImageFallbackDataUri(img.alt);
  img.classList.add("is-fallback");
}

function setupImageFallback() {
  document.addEventListener(
    "error",
    (event) => {
      if (event.target instanceof HTMLImageElement) {
        applyImageFallback(event.target);
      }
    },
    true
  );

  document.querySelectorAll("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      applyImageFallback(img);
    }
  });
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2600);
}

/* ==========================================================================
   Render Katalog
   ========================================================================== */
function renderCatalog() {
  const products = getFilteredProducts();

  if (products.length === 0) {
    el.catalogGrid.innerHTML = `
      <div class="empty-state">
        <strong>Menu tidak ditemukan.</strong>
        <p>Coba kata kunci lain atau pilih tab "Semua Menu".</p>
      </div>
    `;
    return;
  }

  el.catalogGrid.innerHTML = products
    .map((product) => {
      const stock = getProductStock(product.id);
      const isOut = stock <= 0;
      const isLow = stock > 0 && stock <= 5;
      const stockLabel = isOut ? "Stok Habis" : `Stok: ${stock}`;

      return `
        <article class="product-card">
          <div class="product-card__media">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
            <div class="product-card__badges">
              ${
                product.isBestSeller
                  ? '<span class="badge badge--best">Best Seller</span>'
                  : "<span></span>"
              }
              <span class="badge badge--fresh">${escapeHtml(product.freshness)}</span>
            </div>
          </div>

          <div class="product-card__body">
            <div class="product-card__meta">
              <span>${escapeHtml(product.categoryLabel)} &bull; ${escapeHtml(product.spicyLevel)}</span>
              <span class="stock-pill ${isLow || isOut ? "is-low" : ""}">${stockLabel}</span>
            </div>

            <h3>${escapeHtml(product.name)}</h3>
            <p class="product-card__desc">${escapeHtml(product.description)}</p>
            <div class="product-card__unit">${escapeHtml(product.unit)}</div>

            <div class="product-card__footer">
              <span class="product-price">${formatRupiah(product.price)}</span>
              <button
                type="button"
                class="btn btn--primary btn--sm"
                data-add-cart="${escapeHtml(product.id)}"
                ${isOut ? "disabled" : ""}
              >
                ${isOut ? "Habis" : "+ Keranjang"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   Render Keranjang & Checkout
   ========================================================================== */
function renderOrderTypes() {
  el.orderTypeGrid.innerHTML = ORDER_TYPES.map(
    (type) => `
      <button
        type="button"
        class="choice-pill ${state.selectedOrderType === type.id ? "is-active" : ""}"
        data-order-type="${type.id}"
        title="${escapeHtml(type.note)}"
      >
        ${escapeHtml(type.label)}
      </button>
    `
  ).join("");
}

function renderCouriers() {
  el.courierSelect.innerHTML = COURIERS.map(
    (c) => `
      <option value="${c.id}" ${state.selectedCourierId === c.id ? "selected" : ""}>
        ${escapeHtml(c.name)} — ${formatRupiah(c.cost)} (${escapeHtml(c.eta)})
      </option>
    `
  ).join("");
}

function renderPayments() {
  el.paymentOptions.innerHTML = PAYMENT_METHODS.map(
    (pm) => `
      <label class="payment-option ${state.selectedPaymentId === pm.id ? "is-active" : ""}">
        <input
          type="radio"
          name="paymentMethod"
          value="${pm.id}"
          ${state.selectedPaymentId === pm.id ? "checked" : ""}
        />
        <div>
          <strong>${escapeHtml(pm.name)}</strong>
          <small>${escapeHtml(pm.detail)}</small>
        </div>
      </label>
    `
  ).join("");
}

function renderCartAndCheckout() {
  const totals = calculateTotals();

  el.cartCountBadge.textContent = totals.totalCount;
  el.floatingCartCount.textContent = totals.totalCount;
  el.floatingCartTotal.textContent = formatRupiah(totals.total);
  el.floatingCartBtn.hidden = totals.totalCount === 0;

  if (totals.subtotal >= STORE_INFO.freeShippingThreshold) {
    el.freeShippingHint.textContent = "Selamat! Anda mendapat Gratis Ongkir hingga Rp15.000";
  } else if (totals.subtotal > 0) {
    const remaining = STORE_INFO.freeShippingThreshold - totals.subtotal;
    el.freeShippingHint.textContent = `Tambah ${formatRupiah(remaining)} lagi untuk Gratis Ongkir web`;
  } else {
    el.freeShippingHint.textContent = "Belanja Rp100.000 gratis ongkir hingga Rp15.000";
  }

  if (totals.items.length === 0) {
    el.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p><strong>Keranjang masih kosong.</strong></p>
        <p>Pilih Cireng Ayam Suwir Pedas, 6 varian Lumpia, Paket Sharing, atau Frozen Pack.</p>
      </div>
    `;
    el.checkoutForm.hidden = true;
    return;
  }

  el.checkoutForm.hidden = false;
  el.cartItemsContainer.innerHTML = totals.items
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        <div>
          <div class="cart-item__title">${escapeHtml(item.name)}</div>
          <div class="cart-item__price">${formatRupiah(item.price)} &bull; ${escapeHtml(item.unit)}</div>
          <div class="cart-item__controls">
            <div class="qty-stepper">
              <button type="button" data-qty-dec="${escapeHtml(item.id)}" aria-label="Kurangi jumlah">-</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-inc="${escapeHtml(item.id)}" aria-label="Tambah jumlah">+</button>
            </div>
            <button type="button" class="btn-link-danger" data-remove-item="${escapeHtml(item.id)}">
              Hapus
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  renderOrderTypes();
  renderCouriers();
  renderPayments();

  el.checkoutSummary.innerHTML = `
    <div class="summary-row">
      <span>Subtotal (${totals.totalCount} item)</span>
      <span>${formatRupiah(totals.subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>Ongkir (${escapeHtml(totals.courier.name)})</span>
      <span>${formatRupiah(totals.baseShipping)}</span>
    </div>
    ${
      totals.shippingDiscount > 0
        ? `<div class="summary-row" style="color: var(--success)">
            <span>Subsidi Gratis Ongkir Web</span>
            <span>-${formatRupiah(totals.shippingDiscount)}</span>
          </div>`
        : ""
    }
    ${
      totals.discount > 0
        ? `<div class="summary-row" style="color: var(--success)">
            <span>Diskon Promo (${escapeHtml(totals.promo.code)})</span>
            <span>-${formatRupiah(totals.discount)}</span>
          </div>`
        : ""
    }
    <div class="summary-row summary-row--total">
      <span>Total Bayar</span>
      <span>${formatRupiah(totals.total)}</span>
    </div>
  `;
}

function openCart() {
  el.cartBackdrop.hidden = false;
  el.cartDrawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCart() {
  el.cartBackdrop.hidden = true;
  el.cartDrawer.hidden = true;
  document.body.style.overflow = "";
}

/* ==========================================================================
   Pembayaran Otomatis & WhatsApp Order
   ========================================================================== */
function validateCheckoutCustomer() {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();

  if (!name || !phone || !address) {
    showToast("Lengkapi nama, nomor WhatsApp, dan alamat pengiriman.");
    return null;
  }
  return {
    name,
    phone,
    address,
    optIn: document.getElementById("optInReengagement").checked
  };
}

function buildWhatsAppMessage(orderId, customer, totals) {
  const orderTypeObj = ORDER_TYPES.find((t) => t.id === state.selectedOrderType);
  const paymentObj = PAYMENT_METHODS.find((p) => p.id === state.selectedPaymentId);
  const lines = totals.items.map(
    (item) => `- ${item.name} x${item.qty} (${formatRupiah(item.lineTotal)})`
  );

  return [
    `Halo *${STORE_INFO.brandName}*, saya ingin memesan:`,
    orderId ? `No. Pesanan: *${orderId}*` : null,
    `Tipe Pesanan: *${orderTypeObj ? orderTypeObj.label : state.selectedOrderType}*`,
    "",
    "*Daftar Menu:*",
    ...lines,
    "",
    `Kurir: ${totals.courier.name} (${formatRupiah(totals.finalShipping)})`,
    totals.discount > 0 ? `Promo: -${formatRupiah(totals.discount)}` : null,
    `*Total Bayar: ${formatRupiah(totals.total)}*`,
    `Metode Bayar: ${paymentObj ? paymentObj.name : state.selectedPaymentId}`,
    "",
    `Nama: ${customer.name}`,
    `No. WA: ${customer.phone}`,
    `Alamat/Catatan: ${customer.address}`
  ]
    .filter((line) => line !== null)
    .join("\n");
}

function openPaymentSimulation(customer) {
  const totals = calculateTotals();
  const orderId = `CL-${String(Date.now()).slice(-6)}`;
  const paymentMethod = PAYMENT_METHODS.find((p) => p.id === state.selectedPaymentId);

  let instructionHtml = "";
  if (state.selectedPaymentId === "qris") {
    instructionHtml = `
      <div class="qris-box" aria-label="Simulasi QR Code QRIS">
        <svg viewBox="0 0 120 120" width="160" height="160" role="img" aria-label="QRIS Code">
          <rect width="120" height="120" fill="#fff"/>
          <rect x="8" y="8" width="32" height="32" fill="#1c1917"/>
          <rect x="14" y="14" width="20" height="20" fill="#fff"/>
          <rect x="19" y="19" width="10" height="10" fill="#1c1917"/>
          <rect x="80" y="8" width="32" height="32" fill="#1c1917"/>
          <rect x="86" y="14" width="20" height="20" fill="#fff"/>
          <rect x="91" y="19" width="10" height="10" fill="#1c1917"/>
          <rect x="8" y="80" width="32" height="32" fill="#1c1917"/>
          <rect x="14" y="86" width="20" height="20" fill="#fff"/>
          <rect x="19" y="91" width="10" height="10" fill="#1c1917"/>
          <path d="M48 12h8v8h-8zm16 0h8v16h-8zm-16 16h8v8h-8zm24 8h8v8h-8zm-32 16h16v8H40zm24 0h8v16h-8zm16 0h16v8H80zm-68 16h8v8H12zm16 0h16v8H28zm24 8h8v16h-8zm16-8h8v8h-8zm16 8h20v8H84zm-32 24h16v8H52zm24 0h16v8H76zm24 0h12v12h-12z" fill="#1c1917"/>
        </svg>
        <small>NMID: ID102026CIRENGLUMPIA</small>
      </div>
    `;
  } else if (state.selectedPaymentId === "bank") {
    instructionHtml = `
      <div class="va-box">
        VA: 8801 0812 3456 7890
        <div style="font-size:0.78rem;font-weight:600;margin-top:4px;">BCA / Mandiri / BNI / BRI Virtual Account</div>
      </div>
    `;
  } else {
    instructionHtml = `
      <div class="va-box">
        E-Wallet Push Request ke ${escapeHtml(customer.phone)}
        <div style="font-size:0.78rem;font-weight:600;margin-top:4px;">GoPay / OVO / DANA / ShopeePay</div>
      </div>
    `;
  }

  el.paymentModalBody.innerHTML = `
    <span class="badge badge--amber">Simulasi Payment Gateway</span>
    <h2 id="paymentModalTitle" style="margin:0.6rem 0 0.25rem;">Pembayaran Pesanan ${orderId}</h2>
    <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">
      Metode: <strong>${escapeHtml(paymentMethod.name)}</strong><br/>
      Total Tagihan: <strong style="color:var(--accent-red);font-size:1.1rem;">${formatRupiah(totals.total)}</strong>
    </p>
    ${instructionHtml}
    <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:1rem;">
      Setelah klik konfirmasi, stok produk di web akan diperbarui real-time dan pesanan diteruskan ke dapur produksi.
    </p>
    <button type="button" class="btn btn--primary btn--full" id="confirmPaymentBtn">
      Simulasi Pembayaran Berhasil
    </button>
  `;

  el.paymentModal.hidden = false;

  document.getElementById("confirmPaymentBtn").addEventListener("click", () => {
    const waText = encodeURIComponent(buildWhatsAppMessage(orderId, customer, totals));
    const waHref = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${waText}`;

    if (customer.optIn) {
      saveSubscriber(customer.phone);
    }

    commitOrderStock();
    clearCart();
    renderCatalog();
    renderCartAndCheckout();
    closeCart();

    el.paymentModalBody.innerHTML = `
      <span class="badge badge--fresh">Pembayaran Terverifikasi Otomatis</span>
      <h2 id="paymentModalTitle" style="margin:0.65rem 0 0.35rem;">Pesanan ${orderId} Diterima!</h2>
      <p style="font-size:0.92rem;color:var(--text-muted);">
        Terima kasih, <strong>${escapeHtml(customer.name)}</strong>. Pesanan Anda sedang disiapkan fresh
        dan akan dikirim via <strong>${escapeHtml(totals.courier.name)}</strong>.
      </p>
      <div class="summary-box" style="margin:1rem 0;">
        <div class="summary-row"><span>Total Dibayar</span><strong>${formatRupiah(totals.total)}</strong></div>
        <div class="summary-row"><span>Status</span><strong style="color:var(--success)">Lunas &amp; Diproses</strong></div>
      </div>
      <div class="checkout-actions">
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn--wa btn--full">
          Pantau Status via WhatsApp Bisnis
        </a>
        <button type="button" class="btn btn--outline btn--full" id="doneOrderBtn">
          Selesai &amp; Kembali Belanja
        </button>
      </div>
    `;

    document.getElementById("doneOrderBtn").addEventListener("click", () => {
      el.paymentModal.hidden = true;
    });
    showToast(`Pesanan ${orderId} berhasil dibuat!`);
  });
}

/* ==========================================================================
   Render Ulasan & Rating
   ========================================================================== */
function renderProductSelectOptions() {
  el.revProduct.innerHTML = PRODUCTS.map(
    (p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`
  ).join("");
}

function renderReviews() {
  const stats = getReviewStats();
  el.ratingSummaryCard.innerHTML = `
    <div>
      <div class="rating-score">${stats.average}</div>
      <div class="rating-stars" aria-label="Rating rata-rata ${stats.average} dari 5">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
    </div>
    <div style="text-align:right">
      <strong>${stats.total} Ulasan Terverifikasi</strong>
      <div style="font-size:0.82rem;color:var(--text-muted);">Transparansi langsung di web resmi</div>
    </div>
  `;

  const filtered = state.reviews.filter((rev) => {
    if (state.reviewFilter === "all") return true;
    return Number(rev.rating) === Number(state.reviewFilter);
  });

  if (filtered.length === 0) {
    el.reviewsList.innerHTML = `
      <div class="empty-state">Belum ada ulasan untuk filter bintang ini.</div>
    `;
    return;
  }

  el.reviewsList.innerHTML = filtered
    .map((rev) => {
      const stars = "&#9733;".repeat(rev.rating) + "&#9734;".repeat(5 - rev.rating);
      return `
        <article class="review-card">
          <div class="review-card__top">
            <div>
              <div class="review-card__author">${escapeHtml(rev.name)}</div>
              <div class="review-card__meta">${escapeHtml(rev.role)} &bull; ${escapeHtml(rev.date)}</div>
            </div>
            <div class="rating-stars" aria-label="${rev.rating} dari 5 bintang">${stars}</div>
          </div>
          <span class="review-card__product">${escapeHtml(rev.product)}</span>
          <p>${escapeHtml(rev.comment)}</p>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
function bindEvents() {
  // Mobile nav toggle
  el.mobileMenuBtn.addEventListener("click", () => {
    const isOpen = el.mainNav.classList.toggle("is-open");
    el.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  el.mainNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      el.mainNav.classList.remove("is-open");
      el.mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Promo chip copy
  document.querySelectorAll("[data-copy-promo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.copyPromo;
      el.promoInput.value = code;
      navigator.clipboard?.writeText(code).catch(() => {});
      showToast(`Kode ${code} disalin & siap dipakai di keranjang!`);
    });
  });

  // Filter kategori katalog
  el.filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.activeCategory = pill.dataset.category;
      el.filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", String(active));
      });
      renderCatalog();
    });
  });

  // Jump filter dari panel Bulk & Frozen
  document.querySelectorAll("[data-filter-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetCat = btn.dataset.filterJump;
      const matchingPill = document.querySelector(`.filter-pill[data-category="${targetCat}"]`);
      if (matchingPill) matchingPill.click();
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Search katalog
  el.catalogSearch.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  // Add to cart delegation
  el.catalogGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-cart]");
    if (!btn) return;
    const res = addToCart(btn.dataset.addCart);
    showToast(res.message);
    renderCartAndCheckout();
  });

  // Cart drawer open/close
  el.openCartBtn.addEventListener("click", openCart);
  el.floatingCartBtn.addEventListener("click", openCart);
  el.closeCartBtn.addEventListener("click", closeCart);
  el.cartBackdrop.addEventListener("click", closeCart);

  // Cart item qty & remove delegation
  el.cartItemsContainer.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-qty-inc]");
    const dec = e.target.closest("[data-qty-dec]");
    const rem = e.target.closest("[data-remove-item]");
    if (inc) updateCartQty(inc.dataset.qtyInc, 1);
    if (dec) updateCartQty(dec.dataset.qtyDec, -1);
    if (rem) removeFromCart(rem.dataset.removeItem);
    renderCartAndCheckout();
  });

  // Order type choice
  el.orderTypeGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-order-type]");
    if (!btn) return;
    state.selectedOrderType = btn.dataset.orderType;
    if (state.selectedOrderType === "frozen") {
      state.selectedCourierId = "paxel-frozen";
    } else if (state.selectedCourierId === "paxel-frozen") {
      state.selectedCourierId = "gosend-instant";
    }
    renderCartAndCheckout();
  });

  // Courier select
  el.courierSelect.addEventListener("change", (e) => {
    state.selectedCourierId = e.target.value;
    renderCartAndCheckout();
  });

  // Payment method choice
  el.paymentOptions.addEventListener("change", (e) => {
    if (e.target.name === "paymentMethod") {
      state.selectedPaymentId = e.target.value;
      renderCartAndCheckout();
    }
  });

  // Apply promo code
  el.applyPromoBtn.addEventListener("click", () => {
    const res = applyPromoCode(el.promoInput.value);
    el.promoFeedback.textContent = res.message;
    el.promoFeedback.className = `promo-feedback ${res.ok ? "is-ok" : "is-err"}`;
    renderCartAndCheckout();
  });

  // Submit checkout web
  el.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const customer = validateCheckoutCustomer();
    if (!customer) return;
    openPaymentSimulation(customer);
  });

  // Direct order via WhatsApp
  el.orderViaWaBtn.addEventListener("click", () => {
    const customer = validateCheckoutCustomer();
    if (!customer) return;
    const totals = calculateTotals();
    const msg = encodeURIComponent(buildWhatsAppMessage(null, customer, totals));
    window.open(`https://wa.me/${STORE_INFO.whatsappNumber}?text=${msg}`, "_blank", "noopener");
  });

  // Close payment modal
  el.closePaymentModal.addEventListener("click", () => {
    el.paymentModal.hidden = true;
  });

  // Star picker in review form
  el.starPicker.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-star]");
    if (!btn) return;
    selectedRating = Number(btn.dataset.star);
    el.starPicker.querySelectorAll("[data-star]").forEach((starBtn) => {
      starBtn.classList.toggle("is-active", Number(starBtn.dataset.star) <= selectedRating);
    });
  });

  // Submit review
  el.reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("revName").value.trim();
    const role = document.getElementById("revRole").value.trim();
    const product = el.revProduct.value;
    const comment = document.getElementById("revComment").value.trim();

    if (!name || !comment) {
      showToast("Nama dan komentar ulasan wajib diisi.");
      return;
    }

    addReview({ name, role, product, rating: selectedRating, comment });
    el.reviewForm.reset();
    selectedRating = 5;
    el.starPicker.querySelectorAll("[data-star]").forEach((s) => s.classList.add("is-active"));
    renderReviews();
    showToast("Terima kasih! Ulasan Anda sudah tampil di web.");
  });

  // Review filter pills
  el.reviewFilters.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.reviewFilter = pill.dataset.reviewFilter;
      el.reviewFilters.forEach((p) => p.classList.toggle("is-active", p === pill));
      renderReviews();
    });
  });

  // Newsletter / Flash sale re-engagement form
  el.newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const contactInput = document.getElementById("subContact");
    const val = contactInput.value.trim();
    if (!val) return;
    saveSubscriber(val);
    contactInput.value = "";
    showToast("Berhasil! Info flash sale & menu baru akan dikirim ke kontak Anda.");
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
function init() {
  setupImageFallback();
  renderCatalog();
  renderCartAndCheckout();
  renderProductSelectOptions();
  renderReviews();
  bindEvents();
}

init();
