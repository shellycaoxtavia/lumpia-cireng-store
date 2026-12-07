<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Cireng &amp; Lumpia — Fresh Setiap Hari, Pesan Cepat Tanpa Antre</title>
    <meta
      name="description"
      content="Website resmi Cireng & Lumpia: Cireng Ayam Suwir Pedas & 6 Varian Lumpia (Gohyong, Kari, Blones, Keju, Rebung, Best Seller). Tersedia Fresh Harian, Sharing/Bulk Order B2B, dan Frozen Food luar kota."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <!-- Top Promo Bar -->
    <div class="promo-banner" role="region" aria-label="Promo Web Spesial">
      <div class="container promo-banner__inner">
        <p>
          <strong>Promo Khusus Web:</strong> Pakai kode
          <button type="button" class="promo-chip" data-copy-promo="WEBHEMAT15">
            WEBHEMAT15
          </button>
          diskon 15% &amp; <strong>Gratis Ongkir</strong> belanja min. Rp100.000!
        </p>
        <a href="#katalog" class="promo-banner__link">Pesan Sekarang &rarr;</a>
      </div>
    </div>

    <!-- Header & Navigation -->
    <header class="site-header" id="top">
      <div class="container header__inner">
        <a href="#top" class="brand" aria-label="Beranda Cireng & Lumpia">
          <span class="brand__mark" aria-hidden="true">C&amp;L</span>
          <span class="brand__text">
            <strong>Cireng &amp; Lumpia</strong>
            <small>Fresh Kitchen &amp; Frozen</small>
          </span>
        </a>

        <nav class="main-nav" id="mainNav" aria-label="Navigasi Utama">
          <a href="#keunggulan">Keunggulan</a>
          <a href="#katalog">Menu</a>
          <a href="#paket-khusus">Bulk &amp; Frozen</a>
          <a href="#ulasan">Ulasan</a>
          <a href="#kontak">Kanal &amp; Kontak</a>
        </nav>

        <div class="header__actions">
          <button
            type="button"
            class="cart-trigger"
            id="openCartBtn"
            aria-label="Buka keranjang pesanan"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span class="cart-trigger__label">Keranjang</span>
            <span class="cart-badge" id="cartCountBadge">0</span>
          </button>

          <button
            type="button"
            class="mobile-menu-btn"
            id="mobileMenuBtn"
            aria-expanded="false"
            aria-controls="mainNav"
            aria-label="Toggle menu navigasi"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>

    <main>
      <!-- Hero Section -->
      <section class="hero">
        <div class="container hero__grid">
          <div class="hero__content">
            <div class="hero__eyebrow">
              <span class="pulse-dot" aria-hidden="true"></span>
              Diproduksi Fresh Setiap Hari &bull; Tanpa Antre via Web Resmi
            </div>
            <h1>
              Cireng Ayam Suwir Pedas &amp;
              <span class="text-accent">6 Varian Lumpia</span> Isian Padat
            </h1>
            <p class="hero__subtitle">
              Bumbu meresap hingga gigitan terakhir. Pilih <strong>Fresh Harian</strong> untuk
              camilan langsung, <strong>Sharing Pack / Bulk B2B</strong> untuk acara kantor, atau
              <strong>Frozen Food Vakum</strong> siap goreng kirim luar kota.
            </p>

            <div class="hero__cta-group">
              <a href="#katalog" class="btn btn--primary btn--lg">
                Pesan Cepat Sekarang
              </a>
              <a href="#paket-khusus" class="btn btn--outline btn--lg">
                Paket Kantor &amp; Frozen
              </a>
            </div>

            <dl class="hero__stats" aria-label="Statistik Kualitas">
              <div>
                <dt>7 Menu Signature</dt>
                <dd>1 Cireng + 6 Varian Lumpia</dd>
              </div>
              <div>
                <dt>100% Fresh</dt>
                <dd>Isian padat &amp; higienis</dd>
              </div>
              <div>
                <dt>Bayar Otomatis</dt>
                <dd>QRIS, E-Wallet &amp; VA</dd>
              </div>
            </dl>
          </div>

          <div class="hero__media">
            <div class="hero__image-card">
              <img
                src="hero-platter.jpg"
                alt="Sajian Cireng Ayam Suwir Pedas dan Aneka Lumpia Renyah"
                width="640"
                height="520"
              />
              <div class="hero__floating-badge">
                <span class="badge-rating">&#9733; 4.9 / 5.0</span>
                <small>Favorit Milenial, Gen Z &amp; Kantor</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Value Proposition / Keunggulan -->
      <section class="section section--soft" id="keunggulan">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Kualitas &amp; Akses Digital</span>
            <h2>Kenapa Pesan di Web Resmi Cireng &amp; Lumpia?</h2>
            <p>
              Dibuat dengan bahan baku pilihan dari vendor lokal tepercaya, kontrol kualitas ketat,
              serta pemesanan digital praktis langsung dari genggaman Anda.
            </p>
          </div>

          <div class="usp-grid">
            <article class="usp-card">
              <div class="usp-card__icon" aria-hidden="true">&#128293;</div>
              <h3>Fresh Setiap Hari &amp; Isian Padat</h3>
              <p>
                Adonan cireng dan kulit lumpia diproduksi harian secara higienis dengan takaran
                daging &amp; bumbu yang melimpah, bukan sekadar kulit.
              </p>
            </article>

            <article class="usp-card">
              <div class="usp-card__icon" aria-hidden="true">&#9889;</div>
              <h3>Pesan Cepat Tanpa Antre</h3>
              <p>
                Pantau stok real-time di web, checkout otomatis via QRIS/E-Wallet/Bank Transfer,
                dan langsung diantar kurir instan lokal.
              </p>
            </article>

            <article class="usp-card">
              <div class="usp-card__icon" aria-hidden="true">&#127873;</div>
              <h3>Promo Khusus &amp; Gratis Ongkir Web</h3>
              <p>
                Nikmati diskon eksklusif transaksi web (<code>WEBHEMAT15</code>) dan gratis ongkir
                untuk pembelian minimal Rp100.000.
              </p>
            </article>

            <article class="usp-card">
              <div class="usp-card__icon" aria-hidden="true">&#10052;&#65039;</div>
              <h3>Siap Ritel, Bulk B2B &amp; Luar Kota</h3>
              <p>
                Tersedia porsi satuan, Sharing Box untuk rapat/keluarga, hingga kemasan Frozen Vakum
                tahan lama untuk pengiriman luar kota.
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- Interactive Catalog -->
      <section class="section" id="katalog">
        <div class="container">
          <div class="catalog-top">
            <div class="section-header section-header--left">
              <span class="section-tag">Katalog Menu Hibrida</span>
              <h2>Pilih Menu Favorit Anda</h2>
              <p>
                Cireng Ayam Suwir Pedas &amp; 6 varian Lumpia (Gohyong, Kari, Blones, Keju, Rebung,
                Best Seller) siap menemani waktu santai atau lembur Anda.
              </p>
            </div>

            <div class="catalog-search-wrap">
              <label for="catalogSearch" class="sr-only">Cari menu cireng atau lumpia</label>
              <input
                type="search"
                id="catalogSearch"
                class="search-input"
                placeholder="Cari varian (mis. Gohyong, Keju, Frozen)..."
              />
            </div>
          </div>

          <!-- Category Filters -->
          <div class="filter-bar" role="tablist" aria-label="Filter kategori menu">
            <button type="button" class="filter-pill is-active" data-category="all" role="tab" aria-selected="true">
              Semua Menu
            </button>
            <button type="button" class="filter-pill" data-category="cireng" role="tab" aria-selected="false">
              Cireng
            </button>
            <button type="button" class="filter-pill" data-category="lumpia" role="tab" aria-selected="false">
              6 Varian Lumpia
            </button>
            <button type="button" class="filter-pill" data-category="sharing" role="tab" aria-selected="false">
              Paket Sharing / Bulk
            </button>
            <button type="button" class="filter-pill" data-category="frozen" role="tab" aria-selected="false">
              Frozen Food
            </button>
          </div>

          <div class="catalog-grid" id="catalogGrid" aria-live="polite">
            <!-- Diisi dinamis oleh js/app.js -->
          </div>
        </div>
      </section>

      <!-- Highlight Bulk Order B2B & Frozen Food -->
      <section class="section section--warm" id="paket-khusus">
        <div class="container dual-feature">
          <article class="feature-panel">
            <div class="feature-panel__media">
              <img
                src="sharing-pack.jpg"
                alt="Sharing Box dan Paket Katering Bulk Order Kantor"
                loading="lazy"
              />
            </div>
            <div class="feature-panel__body">
              <span class="badge badge--amber">Kantor &amp; Keluarga (B2B)</span>
              <h3>Sharing Pack &amp; Bulk Order Acara</h3>
              <p>
                Butuh camilan untuk rapat kantor, lembur tim, arisan, atau acara keluarga? Pilih
                <strong>Sharing Box (20 pcs)</strong> atau <strong>Paket Bulk B2B (50 pcs)</strong>
                dengan kemasan higienis rapi dan saus terpisah.
              </p>
              <ul class="check-list">
                <li>Bisa custom komposisi Cireng &amp; 6 varian Lumpia</li>
                <li>Gunakan kode <code>KANTOR10</code> untuk diskon tambahan 10%</li>
                <li>Faktur/nota resmi tersedia untuk kebutuhan kantor</li>
              </ul>
              <button
                type="button"
                class="btn btn--primary"
                data-filter-jump="sharing"
              >
                Lihat Paket Sharing &amp; Bulk
              </button>
            </div>
          </article>

          <article class="feature-panel">
            <div class="feature-panel__media">
              <img
                src="frozen-pack.jpg"
                alt="Kemasan Frozen Food Vakum Siap Goreng Luar Kota"
                loading="lazy"
              />
            </div>
            <div class="feature-panel__body">
              <span class="badge badge--red">Jangkauan Luar Kota</span>
              <h3>Frozen Food Vakum Siap Goreng</h3>
              <p>
                Tinggal di luar kota atau ingin stok camilan di kulkas? Varian
                <strong>Frozen Pack</strong> dikemas vakum kedap udara dengan standar food-grade,
                tinggal goreng 5 menit langsung renyah seperti baru dibuat.
              </p>
              <ul class="check-list">
                <li>Tahan hingga 3 bulan dalam suhu freezer (-18&deg;C)</li>
                <li>Dilengkapi panduan menggoreng &amp; saus cocolan vakum</li>
                <li>Pengiriman aman via ekspedisi Cold-Chain / Next-Day</li>
              </ul>
              <button
                type="button"
                class="btn btn--primary"
                data-filter-jump="frozen"
              >
                Lihat Menu Frozen Food
              </button>
            </div>
          </article>
        </div>
      </section>

      <!-- Proses Fresh & Higienis -->
      <section class="section" id="proses-qc">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Standar Produksi &amp; QC</span>
            <h2>Higienis dari Dapur hingga ke Tangan Anda</h2>
            <p>
              Konsistensi rasa dan kebersihan adalah prioritas utama kami di setiap batch produksi.
            </p>
          </div>

          <div class="process-steps">
            <div class="process-step">
              <span class="process-step__num">01</span>
              <h3>Bahan Segar Vendor Lokal</h3>
              <p>Ayam fillet segar, rebung muda bebas bau, dan kulit lumpia pilihan disuplai setiap pagi.</p>
            </div>
            <div class="process-step">
              <span class="process-step__num">02</span>
              <h3>Masak Bumbu Meresap &amp; QC</h3>
              <p>Isian ditumis perlahan hingga bumbu meresap dan lolos pengecekan takaran serta higienitas.</p>
            </div>
            <div class="process-step">
              <span class="process-step__num">03</span>
              <h3>Kemasan Food-Grade</h3>
              <p>Dikemas rapi dengan box tahan panas untuk menu fresh, atau vakum kedap udara untuk frozen.</p>
            </div>
            <div class="process-step">
              <span class="process-step__num">04</span>
              <h3>Pengiriman Instan / Cold-Chain</h3>
              <p>Langsung dijemput kurir ojek online lokal atau dikirim dengan thermal pack ke luar kota.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Rating & Ulasan Pelanggan -->
      <section class="section section--soft" id="ulasan">
        <div class="container">
          <div class="reviews-layout">
            <div class="reviews-left">
              <div class="section-header section-header--left">
                <span class="section-tag">Rating &amp; Feedback Transparan</span>
                <h2>Kata Mereka yang Sudah Mencoba</h2>
                <p>Ulasan jujur langsung dari pembeli di website resmi kami.</p>
              </div>

              <div class="rating-summary-card" id="ratingSummaryCard">
                <!-- Diisi oleh js/app.js -->
              </div>

              <form class="review-form" id="reviewForm" novalidate>
                <h3>Tulis Ulasan Anda</h3>
                <div class="form-row">
                  <label for="revName">Nama Lengkap</label>
                  <input type="text" id="revName" required placeholder="Contoh: Rina Wijaya" />
                </div>
                <div class="form-row">
                  <label for="revRole">Kategori Pembeli</label>
                  <input type="text" id="revRole" placeholder="Contoh: Karyawan / Mahasiswa / Ibu Rumah Tangga" />
                </div>
                <div class="form-row">
                  <label for="revProduct">Menu yang Dipesan</label>
                  <select id="revProduct" required>
                    <!-- Diisi oleh js/app.js -->
                  </select>
                </div>
                <div class="form-row">
                  <label>Rating Anda</label>
                  <div class="star-picker" id="starPicker" role="radiogroup" aria-label="Pilih rating bintang">
                    <button type="button" data-star="1" aria-label="1 bintang">&#9733;</button>
                    <button type="button" data-star="2" aria-label="2 bintang">&#9733;</button>
                    <button type="button" data-star="3" aria-label="3 bintang">&#9733;</button>
                    <button type="button" data-star="4" aria-label="4 bintang">&#9733;</button>
                    <button type="button" data-star="5" class="is-active" aria-label="5 bintang">&#9733;</button>
                  </div>
                </div>
                <div class="form-row">
                  <label for="revComment">Ulasan</label>
                  <textarea
                    id="revComment"
                    rows="3"
                    required
                    placeholder="Ceritakan pengalaman rasa, kerenyahan, atau kecepatan pengirimannya..."
                  ></textarea>
                </div>
                <button type="submit" class="btn btn--primary btn--full">Kirim Ulasan</button>
              </form>
            </div>

            <div class="reviews-right">
              <div class="review-filter-bar">
                <span>Filter Ulasan:</span>
                <button type="button" class="filter-pill is-active" data-review-filter="all">Semua</button>
                <button type="button" class="filter-pill" data-review-filter="5">5 Bintang</button>
                <button type="button" class="filter-pill" data-review-filter="4">4 Bintang</button>
              </div>
              <div class="reviews-list" id="reviewsList">
                <!-- Diisi oleh js/app.js -->
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Re-engagement & Channels -->
      <section class="section" id="kontak">
        <div class="container">
          <div class="channels-card">
            <div class="channels-card__info">
              <span class="section-tag">Kanal Resmi &amp; Flash Sale</span>
              <h2>Ikuti Kami &amp; Dapatkan Info Flash Sale Menu Baru</h2>
              <p>
                Terhubung langsung dengan kanal resmi Cireng &amp; Lumpia untuk update konten menu
                terbaru, promo flash sale mingguan, serta konsultasi pesanan Bulk Order B2B.
              </p>

              <div class="social-links">
                <a
                  href="https://wa.me/6288980529889?text=Halo%20Cireng%20%26%20Lumpia%2C%20saya%20ingin%20bertanya%20tentang%20pesanan."
                  target="_blank"
                  rel="noopener noreferrer"
                  class="social-btn social-btn--wa"
                >
                  WhatsApp Bisnis
                </a>
                <a
                  href="https://instagram.com/cirenglumpia.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="social-btn social-btn--ig"
                >
                  Instagram @cirenglumpia.id
                </a>
                <a
                  href="https://tiktok.com/@cirenglumpia.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="social-btn social-btn--tt"
                >
                  TikTok @cirenglumpia.id
                </a>
              </div>
            </div>

            <form class="newsletter-box" id="newsletterForm">
              <h3>Daftar Notifikasi Promo &amp; Flash Sale</h3>
              <p>Dapatkan info menu baru &amp; kode voucher khusus member web via WhatsApp atau Email.</p>
              <div class="form-row">
                <label for="subContact">Nomor WhatsApp atau Email</label>
                <input
                  type="text"
                  id="subContact"
                  required
                  placeholder="0812xxxx atau nama@email.com"
                />
              </div>
              <button type="submit" class="btn btn--primary btn--full">
                Langganan Info Flash Sale
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="site-footer">
      <div class="container footer__grid">
        <div>
          <strong class="footer__brand">Cireng &amp; Lumpia</strong>
          <p>
            Jajanan gurih &amp; pedas berkualitas premium. Diproduksi fresh setiap hari dengan bahan
            lokal tepercaya.
          </p>
        </div>
        <div>
          <h4>Jam Produksi &amp; Kirim</h4>
          <p>Senin – Minggu: 08.00 – 21.00 WIB</p>
          <p>Pengiriman Instan &amp; Cold-Chain Luar Kota</p>
        </div>
        <div>
          <h4>Kode Promo Aktif</h4>
          <p><code>WEBHEMAT15</code> — Diskon 15% di Web</p>
          <p><code>GRATISONGKIR</code> — Potongan Ongkir Rp15rb</p>
          <p><code>KANTOR10</code> — Diskon 10% Bulk Order</p>
        </div>
      </div>
      <div class="container footer__bottom">
        <p>&copy; 2026 Cireng &amp; Lumpia Official Web Store. Dibuat untuk pemesanan cepat tanpa antre.</p>
      </div>
    </footer>

    <!-- Cart & Checkout Slide-over Drawer -->
    <div class="drawer-backdrop" id="cartBackdrop" hidden></div>
    <aside
      class="cart-drawer"
      id="cartDrawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cartDrawerTitle"
      hidden
    >
      <div class="cart-drawer__header">
        <div>
          <h2 id="cartDrawerTitle">Keranjang &amp; Checkout Web</h2>
          <small id="freeShippingHint">Belanja Rp100.000 gratis ongkir hingga Rp15.000</small>
        </div>
        <button type="button" class="icon-close" id="closeCartBtn" aria-label="Tutup keranjang">
          &times;
        </button>
      </div>

      <div class="cart-drawer__body">
        <!-- Items -->
        <div class="cart-items" id="cartItemsContainer"></div>

        <!-- Checkout Config (shown when cart has items) -->
        <form id="checkoutForm" class="checkout-section" hidden>
          <div class="checkout-block">
            <label class="checkout-label">1. Tipe Pesanan</label>
            <div class="order-type-grid" id="orderTypeGrid">
              <!-- Diisi oleh js/app.js -->
            </div>
          </div>

          <div class="checkout-block">
            <label for="promoInput" class="checkout-label">2. Promo Khusus Web</label>
            <div class="promo-input-row">
              <input
                type="text"
                id="promoInput"
                placeholder="Masukkan kode (mis. WEBHEMAT15)"
              />
              <button type="button" class="btn btn--outline btn--sm" id="applyPromoBtn">
                Pakai
              </button>
            </div>
            <small class="promo-feedback" id="promoFeedback"></small>
          </div>

          <div class="checkout-block">
            <label for="courierSelect" class="checkout-label">3. Metode Pengiriman / Kurir</label>
            <select id="courierSelect" class="checkout-select">
              <!-- Diisi oleh js/app.js -->
            </select>
          </div>

          <div class="checkout-block">
            <label class="checkout-label">4. Metode Pembayaran Otomatis</label>
            <div class="payment-options" id="paymentOptions">
              <!-- Diisi oleh js/app.js -->
            </div>
          </div>

          <div class="checkout-block">
            <label for="custName" class="checkout-label">5. Data Penerima</label>
            <div class="checkout-inputs">
              <input type="text" id="custName" required placeholder="Nama penerima / kantor" />
              <input type="tel" id="custPhone" required placeholder="No. WhatsApp aktif (08xx)" />
              <textarea
                id="custAddress"
                rows="2"
                required
                placeholder="Alamat lengkap pengiriman & catatan (level pedas / jadwal acara)"
              ></textarea>
            </div>
            <label class="checkbox-inline">
              <input type="checkbox" id="optInReengagement" checked />
              <span>Kirim info promo menu baru &amp; flash sale via WhatsApp</span>
            </label>
          </div>

          <!-- Ringkasan Harga -->
          <div class="summary-box" id="checkoutSummary"></div>

          <div class="checkout-actions">
            <button type="submit" class="btn btn--primary btn--full btn--lg">
              Bayar &amp; Buat Pesanan Web
            </button>
            <button type="button" class="btn btn--wa btn--full" id="orderViaWaBtn">
              Kirim Detail Pesanan via WhatsApp
            </button>
          </div>
        </form>
      </div>
    </aside>

    <!-- Payment Simulation Modal -->
    <div class="modal-backdrop" id="paymentModal" role="dialog" aria-modal="true" aria-labelledby="paymentModalTitle" hidden>
      <div class="modal-card">
        <button type="button" class="icon-close modal-close" id="closePaymentModal" aria-label="Tutup modal pembayaran">
          &times;
        </button>
        <div id="paymentModalBody"></div>
      </div>
    </div>

    <!-- Floating Quick Cart Button for Mobile -->
    <button type="button" class="floating-cart-btn" id="floatingCartBtn" hidden>
      <span>Keranjang (<strong id="floatingCartCount">0</strong>)</span>
      <strong id="floatingCartTotal">Rp0</strong>
    </button>

    <!-- Toast Notification -->
    <div class="toast" id="toast" role="status" aria-live="polite" hidden></div>

    <script type="module" src="app.js"></script>
  </body>
</html>
