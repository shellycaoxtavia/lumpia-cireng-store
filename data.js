/**
 * Katalog produk, promo web, opsi kurir, metode pembayaran, dan ulasan awal
 * untuk website resmi Cireng & Lumpia.
 */

export const STORE_INFO = {
  brandName: "Cireng & Lumpia",
  tagline: "Renyah di Luar, Padat & Meresap di Dalam",
  whatsappNumber: "6288980529889",
  instagramHandle: "@cirenglumpia.id",
  tiktokHandle: "@cirenglumpia.id",
  email: "halo@cirenglumpia.id",
  freeShippingThreshold: 100000,
  kitchenHours: "08.00 – 21.00 WIB (Produksi Fresh Setiap Hari)"
};

export const PRODUCTS = [
  {
    id: "cireng-ayam-suwir",
    name: "Cireng Ayam Suwir Pedas",
    category: "cireng",
    categoryLabel: "Cireng",
    price: 22000,
    unit: "1 Porsi (Isi 20 pcs)",
    stock: 500,
    freshness: "Fresh Batch Pagi & Sore",
    isBestSeller: true,
    spicyLevel: "Pedas Nampol",
    image: "assets/images/cireng-ayam-suwir.jpg",
    description:
      "Cireng kenyal-renyah berisi ayam suwir melimpah dengan sambal daun jeruk meresap hingga gigitan terakhir.",
    tags: ["Best Seller", "Pedas Gurih", "Fresh Harian"]
  },
  {
    id: "lumpia-best-seller",
    name: "Lumpia Best Seller (Signature)",
    category: "lumpia",
    categoryLabel: "Lumpia",
    price: 26000,
    unit: "1 Porsi (Isi 20 pcs)",
    stock: 100,
    freshness: "Fresh Goreng Dadakan",
    isBestSeller: true,
    spicyLevel: "Gurih Spesial",
    image: "assets/images/hero-platter.jpg",
    description:
      "Varian favorit paling laris dengan isian padat daging ayam cincang, udang, dan bumbu racikan rahasia yang gurih meresap.",
    tags: ["Best Seller", "Favorit Web"]
  },
  {
    id: "lumpia-gohyong",
    name: "Lumpia Gohyong",
    category: "lumpia",
    categoryLabel: "Lumpia",
    price: 25000,
    unit: "1 Porsi (Isi 20 potong tebal)",
    stock: 100,
    freshness: "Fresh Setiap Hari",
    isBestSeller: true,
    spicyLevel: "Saus Asam Pedas",
    image: "assets/images/lumpia-gohyong.jpg",
    description:
      "Kulit renyah membalut adonan ayam & udang berbumbu ngohiong autentik, lengkap dengan saus cuko gurih-pedas khas.",
    tags: ["Best Seller", "Varian Lumpia"]
  },
  {
    id: "lumpia-kari",
    name: "Lumpia Kari",
    category: "lumpia",
    categoryLabel: "Lumpia",
    price: 24000,
    unit: "1 Porsi (Isi 10 pcs)",
    stock: 100,
    freshness: "Fresh Setiap Hari",
    isBestSeller: false,
    spicyLevel: "Hangat Berempah",
    image: "assets/images/lumpia-gohyong.jpg",
    description:
      "Isian daging ayam, kentang, dan wortel yang dimasak lama bersama bumbu kari rempah aromatik yang kaya rasa.",
    tags: ["Varian Lumpia", "Kaya Rempah"]
  },
  {
    id: "lumpia-blones",
    name: "Lumpia Blones (Bolognese)",
    category: "lumpia",
    categoryLabel: "Lumpia",
    price: 25000,
    unit: "1 Porsi (Isi 20 pcs)",
    stock: 100,
    freshness: "Fresh Setiap Hari",
    isBestSeller: false,
    spicyLevel: "Gurih Manis",
    image: "assets/images/lumpia-keju-blones.jpg",
    description:
      "Perpaduan kulit lumpia krispi dengan isian daging cincang saus bolognese kental, oregano, dan taburan keju gurih.",
    tags: ["Varian Lumpia", "Favorit Gen Z"]
  },
  {
    id: "lumpia-keju",
    name: "Lumpia Keju Lumer",
    category: "lumpia",
    categoryLabel: "Lumpia",
    price: 25000,
    unit: "1 Porsi (Isi 20 pcs)",
    stock: 100,
    freshness: "Fresh Goreng Hangat",
    isBestSeller: true,
    spicyLevel: "Creamy Gurih",
    image: "assets/images/lumpia-keju-blones.jpg",
    description:
      "Keju cheddar dan mozzarella lumer berpadu dengan suwiran ayam gurih dalam balutan kulit lumpia ekstra renyah.",
    tags: ["Best Seller", "Varian Lumpia"]
  },
  {
    id: "lumpia-rebung",
    name: "Lumpia Rebung Klasik",
    category: "lumpia",
    categoryLabel: "Lumpia",
    price: 23000,
    unit: "1 Porsi (Isi 20 pcs)",
    stock: 150,
    freshness: "Fresh Rebung Muda",
    isBestSeller: false,
    spicyLevel: "Gurih Klasik",
    image: "assets/images/lumpia-gohyong.jpg",
    description:
      "Resep tradisional menggunakan rebung muda pilihan yang diolah higienis tanpa bau, tumis ebi, dan telur orak-arik.",
    tags: ["Varian Lumpia", "Klasik Autentik"]
  },
  {
    id: "sharing-box-20",
    name: "Sharing Box Kantor & Keluarga",
    category: "sharing",
    categoryLabel: "Paket Sharing / Bulk",
    price: 98000,
    unit: "1 Box (Isi 80 pcs Mix)",
    stock: 50,
    freshness: "Made to Order (H-2 Jam)",
    isBestSeller: true,
    spicyLevel: "Mix Saus Terpisah",
    image: "assets/images/sharing-pack.jpg",
    description:
      "Paket hemat berisi 10 Cireng Ayam Suwir Pedas + 10 Lumpia Mix (Gohyong, Keju, Best Seller, Blones). Ideal untuk rapat atau lembur.",
    tags: ["Sharing Pack", "Hemat 15%"]
  },
  {
    id: "bulk-b2b-50",
    name: "Paket Katering Bulk Order B2B",
    category: "sharing",
    categoryLabel: "Paket Sharing / Bulk",
    price: 98000,
    unit: "1 Paket Besar (Isi 50 pcs)",
    stock: 100,
    freshness: "Produksi Khusus Acara",
    isBestSeller: false,
    spicyLevel: "Custom Varian",
    image: "assets/images/bulk-catering-b2b.jpg",
    description:
      "Solusi katering porsi besar untuk acara kantor, arisan, atau gathering keluarga. Bebas pilih komposisi cireng & 6 varian lumpia.",
    tags: ["Bulk Order B2B", "Gratis Ongkir"]
  },
  {
    id: "frozen-cireng-10",
    name: "Cireng Ayam Suwir Frozen (Vacuum)",
    category: "frozen",
    categoryLabel: "Frozen Food",
    price: 38000,
    unit: "1 Pack Vacuum (Isi 10 pcs)",
    stock: 32,
    freshness: "Tahan 3 Bulan di Freezer",
    isBestSeller: true,
    spicyLevel: "Pedas Nampol",
    image: "assets/images/frozen-pack.jpg",
    description:
      "Versi beku siap goreng dengan kemasan food-grade vakum kedap udara. Aman dikirim ke luar kota dengan kualitas tetap fresh.",
    tags: ["Frozen Food", "Kirim Luar Kota"]
  },
  {
    id: "frozen-lumpia-mix-12",
    name: "Lumpia 6 Varian Frozen Pack",
    category: "frozen",
    categoryLabel: "Frozen Food",
    price: 62000,
    unit: "1 Pack Vacuum (Isi 12 pcs)",
    stock: 25,
    freshness: "Tahan 3 Bulan di Freezer",
    isBestSeller: false,
    spicyLevel: "Lengkap Saus",
    image: "assets/images/frozen-pack.jpg",
    description:
      "Lengkap semua 6 varian lumpia (masing-masing 2 pcs: Gohyong, Kari, Blones, Keju, Rebung, Best Seller) siap goreng 5 menit.",
    tags: ["Frozen Food", "Semua 6 Varian"]
  }
];

export const ORDER_TYPES = [
  {
    id: "fresh",
    label: "Fresh / Ritel",
    note: "Digoreng fresh saat pesanan masuk untuk dikirim langsung."
  },
  {
    id: "bulk",
    label: "Sharing / Bulk B2B",
    note: "Cocok untuk pesanan kantor, rapat, atau acara keluarga."
  },
  {
    id: "frozen",
    label: "Frozen Food",
    note: "Kemasan vakum siap goreng, aman untuk stok kulkas & luar kota."
  }
];

export const COURIERS = [
  {
    id: "gosend-instant",
    name: "GoSend / GrabExpress Instant",
    eta: "30–60 menit (Dalam Kota)",
    cost: 15000
  },
  {
    id: "ojek-lokal",
    name: "Kurir Instan Lokal Toko",
    eta: "25–45 menit (Radius 8 km)",
    cost: 10000
  },
  {
    id: "paxel-frozen",
    name: "Ekspedisi Cold-Chain / Next Day",
    eta: "1–2 hari (Khusus Frozen Luar Kota)",
    cost: 22000
  }
];

export const PROMO_CODES = {
  WEBHEMAT15: {
    code: "WEBHEMAT15",
    type: "percent",
    value: 15,
    minSubtotal: 40000,
    description: "Diskon 15% khusus transaksi langsung via website (min. Rp40.000)"
  },
  GRATISONGKIR: {
    code: "GRATISONGKIR",
    type: "shipping",
    value: 15000,
    minSubtotal: 50000,
    description: "Potongan ongkir hingga Rp15.000 (min. Rp50.000)"
  },
  KANTOR10: {
    code: "KANTOR10",
    type: "percent",
    value: 10,
    minSubtotal: 150000,
    description: "Diskon 10% paket sharing & bulk order (min. Rp150.000)"
  }
};

export const PAYMENT_METHODS = [
  {
    id: "qris",
    name: "QRIS Otomatis",
    detail: "Scan instan via BCA Mobile, GoPay, OVO, DANA, ShopeePay"
  },
  {
    id: "ewallet",
    name: "E-Wallet (GoPay / OVO / DANA)",
    detail: "Verifikasi cepat langsung dari aplikasi dompet digital"
  },
  {
    id: "bank",
    name: "Bank Transfer (Virtual Account)",
    detail: "BCA, Mandiri, BNI, BRI otomatis tanpa upload bukti"
  }
];

export const INITIAL_REVIEWS = [
  {
    id: "rev-1",
    name: "Nadia Putri",
    role: "Mahasiswi & Pecinta Pedas",
    product: "Cireng Ayam Suwir Pedas",
    rating: 5,
    comment:
      "Isian ayam suwirnya padat banget, nggak pelit sama sekali! Sambal daun jeruknya meresap dan pesan lewat web tinggal ambil tanpa antre.",
    date: "2 hari lalu"
  },
  {
    id: "rev-2",
    name: "Rizky Pratama",
    role: "HRD Kantor Startup",
    product: "Sharing Box Kantor & Keluarga",
    rating: 5,
    comment:
      "Kemarin pesan 3 Sharing Box buat lembur tim. Datang masih hangat, Lumpia Gohyong dan Kejunya langsung ludes duluan. Dapat diskon web juga!",
    date: "5 hari lalu"
  },
  {
    id: "rev-3",
    name: "Siti Rahmawati",
    role: "Ibu Rumah Tangga (Luar Kota)",
    product: "Lumpia 6 Varian Frozen Pack",
    rating: 5,
    comment:
      "Pack frozen-nya rapi dan vakum rapat. Digoreng di rumah kulitnya tetap renyah, anak-anak suka yang Keju dan Blones, suami suka yang Kari & Rebung.",
    date: "1 minggu lalu"
  },
  {
    id: "rev-4",
    name: "Dimas Arya",
    role: "Content Creator",
    product: "Lumpia Gohyong",
    rating: 4,
    comment:
      "Kulitnya kriuk tahan lama dan bumbu gohyongnya kerasa banget rempahnya. Checkout QRIS di web cepat, kurir instan langsung jalan.",
    date: "2 minggu lalu"
  }
];
