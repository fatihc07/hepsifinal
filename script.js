const categories = [
  { name: "Elektronik", img: "https://picsum.photos/seed/cat1/120/120" },
  { name: "Moda", img: "https://picsum.photos/seed/cat2/120/120" },
  { name: "Ev & Yaşam", img: "https://picsum.photos/seed/cat3/120/120" },
  { name: "Spor", img: "https://picsum.photos/seed/cat4/120/120" },
  { name: "Kozmetik", img: "https://picsum.photos/seed/cat5/120/120" },
  { name: "Kitap", img: "https://picsum.photos/seed/cat6/120/120" },
  { name: "Oyun", img: "https://picsum.photos/seed/cat7/120/120" },
  { name: "Saat & Aksesuar", img: "https://picsum.photos/seed/cat8/120/120" },
  { name: "Süpermarket", img: "https://picsum.photos/seed/cat9/120/120" }
];

const products = [
  {
    id: 1,
    title: "Akıllı Saat Pro S5",
    category: "Saat & Aksesuar",
    rating: 4.8,
    reviews: 124,
    installment: "Peşin fiyatına 6 taksit",
    price: 4299,
    oldPrice: 4999,
    stock: 14,
    badge: "Çok Satan",
    variants: ["Siyah", "Gümüş", "Gece Mavisi"],
    desc: "AMOLED ekran, nabız ve SpO2 takibi, 10 gün pil ömrü ve 5ATM suya dayanıklılık.",
    img: "https://picsum.photos/seed/p1/400/300",
    gallery: ["https://picsum.photos/seed/p1/400/300", "https://picsum.photos/seed/p1b/400/300", "https://picsum.photos/seed/p1c/400/300"]
  },
  {
    id: 2,
    title: "Kablosuz Mekanik Klavye",
    category: "Oyun",
    rating: 4.7,
    reviews: 89,
    installment: "Peşin fiyatına 3 taksit",
    price: 1850,
    oldPrice: 2200,
    stock: 5,
    badge: "Süper Fiyat",
    variants: ["Red Switch", "Brown Switch"],
    desc: "Hot-swap switch, RGB aydınlatma, Bluetooth 5.1 ve 2.4GHz çift bağlantı modu.",
    img: "https://picsum.photos/seed/p2/400/300",
    gallery: ["https://picsum.photos/seed/p2/400/300", "https://picsum.photos/seed/p2b/400/300"]
  },
  {
    id: 3,
    title: '4K Ultra HD Monitör 27"',
    category: "Elektronik",
    rating: 4.9,
    reviews: 210,
    installment: "Peşin fiyatına 9 taksit",
    price: 9499,
    oldPrice: 10999,
    stock: 3,
    badge: "En Çok Tercih Edilen",
    variants: ["27 inç 60Hz", "27 inç 144Hz"],
    desc: "IPS panel, %99 sRGB renk doğruluğu, HDR10 desteği ve göz yormayan Flicker-Free teknolojisi.",
    img: "https://picsum.photos/seed/p3/400/300",
    gallery: ["https://picsum.photos/seed/p3/400/300", "https://picsum.photos/seed/p3b/400/300"]
  },
  {
    id: 4,
    title: "Koşu Ayakkabısı Air",
    category: "Spor",
    rating: 4.6,
    reviews: 64,
    installment: "Peşin fiyatına 4 taksit",
    price: 2799,
    oldPrice: null,
    stock: 19,
    badge: "Yeni",
    variants: ["40", "41", "42", "43", "44"],
    desc: "Nefes alan file üst yüzey ve darbe emici taban ile uzun mesafe koşularına uygun.",
    img: "https://picsum.photos/seed/p4/400/300",
    gallery: ["https://picsum.photos/seed/p4/400/300", "https://picsum.photos/seed/p4b/400/300"]
  },
  {
    id: 5,
    title: "Espresso Kahve Makinesi",
    category: "Ev & Yaşam",
    rating: 4.8,
    reviews: 152,
    installment: "Peşin fiyatına 6 taksit",
    price: 6190,
    oldPrice: 6990,
    stock: 8,
    badge: "Çok Satan",
    variants: ["İnox", "Mat Siyah"],
    desc: "15 bar basınç pompası, buhar çubuğu ve paslanmaz çelik gövde ile barista kalitesinde kahve.",
    img: "https://picsum.photos/seed/p5/400/300",
    gallery: ["https://picsum.photos/seed/p5/400/300", "https://picsum.photos/seed/p5b/400/300"]
  },
  {
    id: 6,
    title: "Bluetooth Hoparlör Mini",
    category: "Elektronik",
    rating: 4.5,
    reviews: 47,
    installment: "Peşin fiyatına 3 taksit",
    price: 1199,
    oldPrice: null,
    stock: 22,
    badge: null,
    variants: ["Siyah", "Kırmızı", "Mavi"],
    desc: "IPX7 su geçirmez tasarım, 12 saat çalma süresi ve güçlü bas performansı.",
    img: "https://picsum.photos/seed/p6/400/300",
    gallery: ["https://picsum.photos/seed/p6/400/300", "https://picsum.photos/seed/p6b/400/300"]
  },
  {
    id: 7,
    title: "Sırt Çantası Su Geçirmez",
    category: "Moda",
    rating: 4.7,
    reviews: 98,
    installment: "Peşin fiyatına 3 taksit",
    price: 899,
    oldPrice: 1099,
    stock: 11,
    badge: "Süper Fiyat",
    variants: ["Antrasit", "Siyah", "Lacivert"],
    desc: "15.6 inç laptop bölmeli, USB şarj çıkışlı ve suya dayanıklı günlük/seyahat çantası.",
    img: "https://picsum.photos/seed/p7/400/300",
    gallery: ["https://picsum.photos/seed/p7/400/300", "https://picsum.photos/seed/p7b/400/300"]
  },
  {
    id: 8,
    title: "Oyun Faresi 16000 DPI",
    category: "Oyun",
    rating: 4.9,
    reviews: 315,
    installment: "Peşin fiyatına 4 taksit",
    price: 1450,
    oldPrice: 1750,
    stock: 4,
    badge: "Çok Satan",
    variants: ["Siyah", "Beyaz"],
    desc: "Ultra hafif 62g gövde, programlanabilir 6 tuş ve yüksek hassasiyetli optik sensör.",
    img: "https://picsum.photos/seed/p8/400/300",
    gallery: ["https://picsum.photos/seed/p8/400/300", "https://picsum.photos/seed/p8b/400/300"]
  },
  {
    id: 9,
    title: "Hyaluronik Nemlendirici Serum",
    category: "Kozmetik",
    rating: 4.8,
    reviews: 176,
    installment: "Peşin fiyatına 3 taksit",
    price: 549,
    oldPrice: 699,
    stock: 30,
    badge: "Çok Satan",
    variants: ["30 ml", "50 ml"],
    desc: "Cildi derinlemesine nemlendiren, dermatolojik olarak test edilmiş yoğun bakım serumu.",
    img: "https://picsum.photos/seed/p9/400/300",
    gallery: ["https://picsum.photos/seed/p9/400/300", "https://picsum.photos/seed/p9b/400/300"]
  },
  {
    id: 10,
    title: "Modern Yazılım Mimarisi",
    category: "Kitap",
    rating: 4.9,
    reviews: 73,
    installment: "Peşin fiyatına 3 taksit",
    price: 380,
    oldPrice: null,
    stock: 40,
    badge: "Yeni",
    variants: ["Karton Kapak", "Ciltli"],
    desc: "Temiz kod, mikroservisler ve ölçeklenebilir web sistemleri üzerine kapsamlı başucu rehberi.",
    img: "https://picsum.photos/seed/p10/400/300",
    gallery: ["https://picsum.photos/seed/p10/400/300"]
  },
  {
    id: 11,
    title: "Organik Filtre Kahve 1 kg",
    category: "Süpermarket",
    rating: 4.7,
    reviews: 245,
    installment: "Tek çekim",
    price: 620,
    oldPrice: 740,
    stock: 25,
    badge: "Süper Fiyat",
    variants: ["Öğütülmüş", "Çekirdek"],
    desc: "%100 Arabica çekirdeklerinden orta kavrum, dengeli asidite ve zengin aroma.",
    img: "https://picsum.photos/seed/p11/400/300",
    gallery: ["https://picsum.photos/seed/p11/400/300"]
  },
  {
    id: 12,
    title: "Oversize Pamuklu Hoodie",
    category: "Moda",
    rating: 4.6,
    reviews: 112,
    installment: "Peşin fiyatına 3 taksit",
    price: 990,
    oldPrice: 1250,
    stock: 16,
    badge: null,
    variants: ["S", "M", "L", "XL"],
    desc: "%100 organik pamuk, 3 iplik şardonlu kumaş ile dört mevsim konforlu kesim.",
    img: "https://picsum.photos/seed/p12/400/300",
    gallery: ["https://picsum.photos/seed/p12/400/300", "https://picsum.photos/seed/p12b/400/300"]
  },
  {
    id: 13,
    title: "Akıllı Robot Süpürge S8",
    category: "Ev & Yaşam",
    rating: 4.9,
    reviews: 198,
    installment: "Peşin fiyatına 9 taksit",
    price: 8999,
    oldPrice: 10499,
    stock: 2,
    badge: "Fırsat",
    variants: ["Beyaz", "Siyah"],
    desc: "Lidar haritalama, 5000Pa emiş gücü ve otomatik paspas kaldırma özelliği.",
    img: "https://picsum.photos/seed/p13/400/300",
    gallery: ["https://picsum.photos/seed/p13/400/300", "https://picsum.photos/seed/p13b/400/300"]
  },
  {
    id: 14,
    title: "Ayarlanabilir Dambıl Seti 20 kg",
    category: "Spor",
    rating: 4.7,
    reviews: 81,
    installment: "Peşin fiyatına 6 taksit",
    price: 1690,
    oldPrice: 1950,
    stock: 9,
    badge: null,
    variants: ["20 kg", "30 kg"],
    desc: "Kaymaz tutma sapı ve pratik ağırlık kilidi ile evde profesyonel antrenman imkanı.",
    img: "https://picsum.photos/seed/p14/400/300",
    gallery: ["https://picsum.photos/seed/p14/400/300"]
  },
  {
    id: 15,
    title: "Klasik Deri Kordonlu Saat",
    category: "Saat & Aksesuar",
    rating: 4.8,
    reviews: 67,
    installment: "Peşin fiyatına 6 taksit",
    price: 2450,
    oldPrice: null,
    stock: 12,
    badge: "Yeni",
    variants: ["Kahverengi", "Siyah"],
    desc: "Safir cam, paslanmaz çelik kasa ve gerçek deri kordon ile zamansız tasarım.",
    img: "https://picsum.photos/seed/p15/400/300",
    gallery: ["https://picsum.photos/seed/p15/400/300"]
  },
  {
    id: 16,
    title: "Güneş Koruyucu Krem SPF 50+",
    category: "Kozmetik",
    rating: 4.8,
    reviews: 204,
    installment: "Peşin fiyatına 3 taksit",
    price: 429,
    oldPrice: 520,
    stock: 35,
    badge: "Çok Satan",
    variants: ["50 ml", "100 ml"],
    desc: "Beyaz iz bırakmayan su bazlı formül, UVA/UVB yüksek koruma.",
    img: "https://picsum.photos/seed/p16/400/300",
    gallery: ["https://picsum.photos/seed/p16/400/300"]
  }
];

const featuredProducts = [
  {
    id: 101,
    title: "ProBook X15 Ultra",
    category: "Elektronik",
    rating: 4.9,
    reviews: 84,
    installment: "Peşin fiyatına 9 taksit",
    price: 28999,
    oldPrice: 33499,
    stock: 4,
    variants: ["16GB / 512GB", "32GB / 1TB"],
    desc: "16 GB RAM, 512 GB NVMe SSD ve 14 saat pil ömrü ile iş ve oyun için ideal.",
    img: "https://picsum.photos/seed/laptop/320/220",
    gallery: ["https://picsum.photos/seed/laptop/320/220", "https://picsum.photos/seed/laptop2/320/220"]
  },
  {
    id: 102,
    title: "SoundMax ANC Pro",
    category: "Elektronik",
    rating: 4.8,
    reviews: 132,
    installment: "Peşin fiyatına 6 taksit",
    price: 3499,
    oldPrice: 3999,
    stock: 15,
    variants: ["Mat Siyah", "Gümüş"],
    desc: "Aktif gürültü engelleme ve 40 saat kesintisiz müzik.",
    img: "https://picsum.photos/seed/headphone/300/160",
    gallery: ["https://picsum.photos/seed/headphone/300/160", "https://picsum.photos/seed/headphone2/300/160"]
  }
];

const allProducts = [...products, ...featuredProducts];
const FREE_SHIPPING_LIMIT = 2000;
const SHIPPING_FEE = 49;

const COUPONS = {
  FINAL10: { type: "percent", value: 10, label: "FINAL10 (%10 İndirim)" },
  HOSGELDIN15: { type: "percent", value: 15, label: "HOSGELDIN15 (%15 İndirim)" },
  KARGO: { type: "shipping", value: 0, label: "KARGO (Ücretsiz Kargo)" }
};

function safeLoadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// Durum (State)
let cart = safeLoadStorage("hf_cart", []);
let favorites = safeLoadStorage("hf_favs", []);
let compareList = safeLoadStorage("hf_compare", []);
let recentlyViewed = safeLoadStorage("hf_recent", []);
let orders = safeLoadStorage("hf_orders", []);
let userReviews = safeLoadStorage("hf_reviews", {});

let activeCategory = null;
let showOnlyFavorites = false;
let searchQuery = "";
let priceRange = "all";
let minRating = 0;
let discountOnly = false;
let currentSort = "default";
let activeCoupon = null;

// Yardımcılar
const formatPrice = (num) => `${new Intl.NumberFormat("tr-TR").format(num)} TL`;

function showToast(message, type = "primary") {
  const container = document.getElementById("toastContainer");
  const toastEl = document.createElement("div");
  toastEl.className = `toast align-items-center text-bg-${type} border-0`;
  toastEl.setAttribute("role", "alert");
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Kapat"></button>
    </div>
  `;
  container.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: 2300 });
  toast.show();
  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
}

function getProductReviews(productId) {
  const custom = userReviews[productId] || [];
  const defaults = [
    { author: "Mert K.", score: 5, text: "Paketleme çok özenliydi, ertesi gün elime ulaştı. Kesinlikle tavsiye ederim.", date: "2 gün önce" },
    { author: "Selin A.", score: 4, text: "Fiyat performans açısından gayet başarılı, beklentimi karşıladı.", date: "1 hafta önce" }
  ];
  return [...custom, ...defaults];
}

// Kategoriler
const categoryList = document.getElementById("categoryList");
function renderCategories() {
  categoryList.innerHTML = categories.map(c => {
    const count = products.filter(p => p.category === c.name).length;
    return `
      <div class="category-item text-center p-2 border rounded-3 bg-body shadow-sm flex-shrink-0 ${activeCategory === c.name ? "active" : ""}" data-category="${c.name}">
        <img src="${c.img}" alt="${c.name}" class="rounded-circle mb-2">
        <div class="small fw-semibold">${c.name}</div>
        <div class="text-muted" style="font-size:0.72rem;">${count} ürün</div>
      </div>
    `;
  }).join("");
}

document.getElementById("catPrevBtn")?.addEventListener("click", () => {
  categoryList.scrollBy({ left: -280, behavior: "smooth" });
});
document.getElementById("catNextBtn")?.addEventListener("click", () => {
  categoryList.scrollBy({ left: 280, behavior: "smooth" });
});

// Filtreleme, Sıralama ve Aktif Çipler
const productGrid = document.getElementById("productGrid");
const productsHeading = document.getElementById("productsHeading");
const resultCount = document.getElementById("resultCount");
const activeFilterChips = document.getElementById("activeFilterChips");

function getFilteredProducts() {
  let list = [...products];

  if (activeCategory) list = list.filter(p => p.category === activeCategory);
  if (showOnlyFavorites) list = list.filter(p => favorites.includes(p.id));
  if (discountOnly) list = list.filter(p => Boolean(p.oldPrice));
  if (minRating > 0) list = list.filter(p => p.rating >= minRating);

  if (priceRange !== "all") {
    const [minP, maxP] = priceRange.split("-").map(Number);
    list = list.filter(p => p.price >= minP && p.price <= maxP);
  }

  if (searchQuery) {
    list = list.filter(p =>
      p.title.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery) ||
      p.desc.toLowerCase().includes(searchQuery)
    );
  }

  if (currentSort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (currentSort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (currentSort === "rating-desc") list.sort((a, b) => b.rating - a.rating);
  else if (currentSort === "reviews-desc") list.sort((a, b) => b.reviews - a.reviews);

  return list;
}

function renderFilterChips() {
  const chips = [];
  if (activeCategory) chips.push({ key: "cat", label: `Kategori: ${activeCategory}` });
  if (showOnlyFavorites) chips.push({ key: "fav", label: "Sadece Favoriler" });
  if (priceRange !== "all") chips.push({ key: "price", label: `Fiyat: ${priceRange.replace("-", " - ")} TL` });
  if (minRating > 0) chips.push({ key: "rating", label: `${minRating}★ ve üzeri` });
  if (discountOnly) chips.push({ key: "discount", label: "Sadece İndirimli" });
  if (searchQuery) chips.push({ key: "search", label: `Arama: "${searchQuery}"` });

  if (chips.length === 0) {
    activeFilterChips.innerHTML = "";
    return;
  }

  activeFilterChips.innerHTML = chips.map(c => `
    <span class="badge rounded-pill text-bg-primary d-inline-flex align-items-center gap-1 py-2 px-3">
      ${c.label}
      <button type="button" class="btn-close btn-close-white ms-1 remove-chip-btn" data-key="${c.key}" style="font-size:0.6rem;" aria-label="Kaldır"></button>
    </span>
  `).join("") + `<button class="btn btn-sm btn-link text-danger text-decoration-none p-0 ms-2" id="clearAllChipsBtn" type="button">Tümünü Temizle</button>`;
}

function resetAllFilters() {
  activeCategory = null;
  showOnlyFavorites = false;
  searchQuery = "";
  priceRange = "all";
  minRating = 0;
  discountOnly = false;
  document.getElementById("searchInput").value = "";
  document.getElementById("clearSearchBtn").classList.add("d-none");
  document.getElementById("priceRangeSelect").value = "all";
  document.getElementById("ratingFilterSelect").value = "0";
  document.getElementById("discountOnlySwitch").checked = false;
  updateFavBadge();
  renderCategories();
  renderProducts();
}

function renderProducts() {
  const list = getFilteredProducts();
  renderFilterChips();

  if (showOnlyFavorites) productsHeading.textContent = "Favori Ürünlerim";
  else if (activeCategory) productsHeading.textContent = `${activeCategory} Ürünleri`;
  else productsHeading.textContent = "Öne Çıkan Ürünler";

  resultCount.textContent = `${list.length} ürün listeleniyor`;

  if (list.length === 0) {
    productGrid.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="bi bi-search fs-1 text-muted d-block mb-2"></i>
        <p class="text-muted mb-3">Seçtiğiniz filtrelere uygun ürün bulunamadı.</p>
        <button class="btn btn-outline-primary btn-sm" id="clearFiltersBtn" type="button">Filtreleri Temizle</button>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = list.map(p => {
    const isFav = favorites.includes(p.id);
    const isCompared = compareList.includes(p.id);
    const discountPct = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : null;
    const lowStock = p.stock <= 5;

    return `
      <div class="col">
        <div class="card h-100 product-card shadow-sm border-0 position-relative">
          <div class="discount-badge-wrap">
            ${discountPct ? `<span class="badge bg-danger">%${discountPct}</span>` : ""}
            ${p.badge ? `<span class="badge bg-dark bg-opacity-75">${p.badge}</span>` : ""}
          </div>
          <div class="card-action-btns">
            <button class="btn btn-sm ${isFav ? "btn-danger" : "btn-light border"} icon-circle-btn toggle-fav" data-id="${p.id}" type="button" title="Favorilere ekle">
              <i class="bi ${isFav ? "bi-heart-fill" : "bi-heart"}"></i>
            </button>
            <button class="btn btn-sm ${isCompared ? "btn-info text-dark" : "btn-light border"} icon-circle-btn toggle-compare" data-id="${p.id}" type="button" title="Karşılaştır">
              <i class="bi bi-arrow-left-right"></i>
            </button>
          </div>
          <div class="product-img-wrap">
            <img src="${p.img}" class="card-img-top open-detail" data-id="${p.id}" alt="${p.title}">
          </div>
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <small class="text-muted">${p.category}</small>
              ${lowStock ? `<small class="text-danger fw-semibold">Son ${p.stock} ürün</small>` : ""}
            </div>
            <h6 class="card-title fw-semibold mb-1 open-detail" data-id="${p.id}" style="cursor:pointer;">${p.title}</h6>
            <div class="text-warning small mb-1"><i class="bi bi-star-fill"></i> ${p.rating} <span class="text-muted">(${p.reviews})</span></div>
            <div class="text-muted small mb-3">${p.installment}</div>
            <div class="mt-auto d-flex align-items-center justify-content-between gap-2">
              <div>
                ${p.oldPrice ? `<div class="text-muted text-decoration-line-through small">${formatPrice(p.oldPrice)}</div>` : ""}
                <span class="product-price">${formatPrice(p.price)}</span>
              </div>
              <button class="btn btn-sm btn-outline-primary add-to-cart" data-id="${p.id}" type="button">Sepete Ekle</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Sepet İşlemleri
function saveCart() {
  localStorage.setItem("hf_cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(productId, variant = null) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  const chosenVariant = variant || (product.variants ? product.variants[0] : "Standart");
  const existing = cart.find(item => item.id === productId && item.variant === chosenVariant);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, variant: chosenVariant, qty: 1 });
  }
  saveCart();
  showToast(`<strong>${product.title}</strong> (${chosenVariant}) sepete eklendi.`, "success");
}

function updateCartQty(productId, variant, delta) {
  const item = cart.find(i => i.id === productId && i.variant === variant);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => !(i.id === productId && i.variant === variant));
  }
  saveCart();
}

function calculateCartTotals() {
  let subtotal = 0;
  cart.forEach(item => {
    const p = allProducts.find(prod => prod.id === item.id);
    if (p) subtotal += p.price * item.qty;
  });

  let discount = 0;
  if (activeCoupon && COUPONS[activeCoupon]?.type === "percent") {
    discount = Math.round(subtotal * (COUPONS[activeCoupon].value / 100));
  }
  const afterDiscount = subtotal - discount;
  const freeByCoupon = activeCoupon === "KARGO";
  const shipping = (afterDiscount >= FREE_SHIPPING_LIMIT || freeByCoupon || subtotal === 0) ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;
  return { subtotal, discount, afterDiscount, shipping, total };
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = totalCount;

  const cartItemsEl = document.getElementById("cartItems");
  const cartFooter = document.getElementById("cartFooter");
  const freeShippingBox = document.getElementById("freeShippingBox");

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="text-center text-muted py-5">
        <i class="bi bi-cart-x fs-1 d-block mb-2"></i>
        <p class="mb-0">Sepetiniz şu an boş.</p>
      </div>
    `;
    cartFooter.classList.add("d-none");
    freeShippingBox.classList.add("d-none");
    activeCoupon = null;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => {
    const p = allProducts.find(prod => prod.id === item.id);
    if (!p) return "";
    return `
      <div class="d-flex align-items-center gap-3 border-bottom py-2">
        <img src="${p.img}" alt="${p.title}" class="rounded" style="width:56px;height:56px;object-fit:cover;">
        <div class="flex-grow-1">
          <div class="fw-semibold small">${p.title}</div>
          <div class="text-muted" style="font-size:0.75rem;">Seçenek: ${item.variant || "Standart"}</div>
          <div class="text-success small fw-bold">${formatPrice(p.price)}</div>
        </div>
        <div class="btn-group btn-group-sm">
          <button class="btn btn-outline-secondary cart-qty-btn" data-id="${p.id}" data-variant="${item.variant || "Standart"}" data-delta="-1" type="button">-</button>
          <span class="btn btn-outline-secondary disabled text-body">${item.qty}</span>
          <button class="btn btn-outline-secondary cart-qty-btn" data-id="${p.id}" data-variant="${item.variant || "Standart"}" data-delta="1" type="button">+</button>
        </div>
      </div>
    `;
  }).join("");

  const { subtotal, discount, afterDiscount, shipping, total } = calculateCartTotals();

  freeShippingBox.classList.remove("d-none");
  const progressPct = Math.min(100, Math.round((afterDiscount / FREE_SHIPPING_LIMIT) * 100));
  const bar = document.getElementById("freeShippingBar");
  const txt = document.getElementById("freeShippingText");
  bar.style.width = `${shipping === 0 ? 100 : progressPct}%`;

  if (shipping === 0) {
    txt.innerHTML = `<span class="text-success fw-semibold"><i class="bi bi-truck me-1"></i>Ücretsiz kargo kazandınız!</span>`;
  } else {
    txt.innerHTML = `<i class="bi bi-truck me-1 text-primary"></i>Ücretsiz kargo için <strong>${formatPrice(FREE_SHIPPING_LIMIT - afterDiscount)}</strong> daha ekleyin.`;
  }

  const couponBadge = document.getElementById("activeCouponBadge");
  if (activeCoupon && COUPONS[activeCoupon]) {
    couponBadge.classList.remove("d-none");
    couponBadge.innerHTML = `
      <span class="badge text-bg-success d-inline-flex align-items-center gap-1">
        <i class="bi bi-tag-fill"></i> ${COUPONS[activeCoupon].label}
        <button type="button" class="btn-close btn-close-white ms-1" id="removeCouponBtn" style="font-size:0.55rem;" aria-label="Kuponu kaldır"></button>
      </span>
    `;
  } else {
    couponBadge.classList.add("d-none");
  }

  document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
  document.getElementById("cartShipping").textContent = shipping === 0 ? "Ücretsiz" : formatPrice(shipping);
  document.getElementById("cartTotal").textContent = formatPrice(total);

  const discountRow = document.getElementById("discountRow");
  if (discount > 0) {
    discountRow.classList.remove("d-none");
    document.getElementById("discountLabel").textContent = `İndirim (${activeCoupon})`;
    document.getElementById("cartDiscount").textContent = `-${formatPrice(discount)}`;
  } else {
    discountRow.classList.add("d-none");
  }

  cartFooter.classList.remove("d-none");
}

// Favoriler
function updateFavBadge() {
  document.getElementById("favCount").textContent = favorites.length;
  const btn = document.getElementById("favFilterBtn");
  btn.classList.toggle("btn-danger", showOnlyFavorites);
  btn.classList.toggle("btn-outline-danger", !showOnlyFavorites);
}

function toggleFavorite(productId) {
  if (favorites.includes(productId)) {
    favorites = favorites.filter(id => id !== productId);
    showToast("Ürün favorilerden çıkarıldı.", "secondary");
  } else {
    favorites.push(productId);
    showToast("Ürün favorilere eklendi.", "danger");
  }
  localStorage.setItem("hf_favs", JSON.stringify(favorites));
  updateFavBadge();
  renderProducts();
}

// Ürün Karşılaştırma
function updateCompareUI() {
  document.getElementById("compareCount").textContent = compareList.length;
  const body = document.getElementById("compareBody");

  if (compareList.length === 0) {
    body.innerHTML = `<div class="text-center text-muted py-4">Karşılaştırmak için ürün kartlarındaki <i class="bi bi-arrow-left-right"></i> ikonuna tıklayın (en fazla 3 ürün).</div>`;
    return;
  }

  const items = compareList.map(id => allProducts.find(p => p.id === id)).filter(Boolean);
  body.innerHTML = `
    <div class="table-responsive">
      <table class="table table-bordered align-middle text-center mb-0">
        <thead>
          <tr>
            <th class="text-start">Özellik</th>
            ${items.map(p => `
              <th>
                <img src="${p.img}" alt="${p.title}" class="rounded mb-2" style="height:80px;object-fit:cover;"><br>
                <span class="small fw-bold">${p.title}</span><br>
                <button class="btn btn-xs btn-link text-danger small p-0 remove-compare-btn" data-id="${p.id}" type="button">Kaldır</button>
              </th>
            `).join("")}
          </tr>
        </thead>
        <tbody>
          <tr><td class="text-start fw-semibold">Fiyat</td>${items.map(p => `<td class="fw-bold text-success">${formatPrice(p.price)}</td>`).join("")}</tr>
          <tr><td class="text-start fw-semibold">Kategori</td>${items.map(p => `<td>${p.category}</td>`).join("")}</tr>
          <tr><td class="text-start fw-semibold">Puan</td>${items.map(p => `<td class="text-warning"><i class="bi bi-star-fill"></i> ${p.rating} (${p.reviews})</td>`).join("")}</tr>
          <tr><td class="text-start fw-semibold">Taksit</td>${items.map(p => `<td class="small">${p.installment}</td>`).join("")}</tr>
          <tr><td class="text-start fw-semibold">Stok</td>${items.map(p => `<td class="small">${p.stock} adet</td>`).join("")}</tr>
          <tr>
            <td class="text-start fw-semibold">İşlem</td>
            ${items.map(p => `<td><button class="btn btn-sm btn-primary add-to-cart" data-id="${p.id}" type="button">Sepete Ekle</button></td>`).join("")}
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function toggleCompare(productId) {
  if (compareList.includes(productId)) {
    compareList = compareList.filter(id => id !== productId);
    showToast("Ürün karşılaştırma listesinden çıkarıldı.", "secondary");
  } else {
    if (compareList.length >= 3) {
      showToast("En fazla 3 ürün karşılaştırabilirsiniz.", "warning");
      return;
    }
    compareList.push(productId);
    showToast("Ürün karşılaştırma listesine eklendi.", "info");
  }
  localStorage.setItem("hf_compare", JSON.stringify(compareList));
  updateCompareUI();
  renderProducts();
}

// Son Gezilen Ürünler
function addRecentlyViewed(productId) {
  recentlyViewed = [productId, ...recentlyViewed.filter(id => id !== productId)].slice(0, 6);
  localStorage.setItem("hf_recent", JSON.stringify(recentlyViewed));
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const section = document.getElementById("recentlyViewedSection");
  const container = document.getElementById("recentlyViewedList");
  const items = recentlyViewed.map(id => allProducts.find(p => p.id === id)).filter(Boolean);

  if (items.length === 0) {
    section.classList.add("d-none");
    return;
  }

  section.classList.remove("d-none");
  container.innerHTML = items.map(p => `
    <div class="card recent-card shadow-sm border-0 flex-shrink-0 open-detail" data-id="${p.id}">
      <img src="${p.img}" class="card-img-top" alt="${p.title}" style="height:100px;object-fit:cover;">
      <div class="card-body p-2">
        <div class="small fw-semibold text-truncate">${p.title}</div>
        <div class="small fw-bold text-success">${formatPrice(p.price)}</div>
      </div>
    </div>
  `).join("");
}

// Ürün Detay Modalı
const detailModal = new bootstrap.Modal(document.getElementById("productDetailModal"));
let activeDetailId = null;
let selectedDetailVariant = null;

function renderDetailReviews(productId) {
  const list = getProductReviews(productId);
  document.getElementById("reviewTabCount").textContent = list.length;
  document.getElementById("reviewList").innerHTML = list.map(r => `
    <div class="border-bottom pb-2 mb-2">
      <div class="d-flex justify-content-between align-items-center">
        <strong class="small">${r.author}</strong>
        <small class="text-muted">${r.date}</small>
      </div>
      <div class="text-warning small mb-1">${"★".repeat(r.score)}${"☆".repeat(5 - r.score)}</div>
      <p class="small text-muted mb-0">${r.text}</p>
    </div>
  `).join("");
}

function openProductDetail(productId) {
  const p = allProducts.find(item => item.id === productId);
  if (!p) return;
  activeDetailId = p.id;
  addRecentlyViewed(p.id);

  document.getElementById("detailTitle").textContent = p.title;
  document.getElementById("detailImg").src = p.img;
  document.getElementById("detailImg").alt = p.title;
  document.getElementById("detailCategory").textContent = p.category;
  document.getElementById("detailStock").innerHTML = p.stock <= 5
    ? `<span class="text-danger fw-semibold">Son ${p.stock} ürün!</span>`
    : `<span class="text-success"><i class="bi bi-check-circle me-1"></i>Stokta (${p.stock} adet)</span>`;
  document.getElementById("detailRating").textContent = `${p.rating} (${p.reviews} değerlendirme)`;
  document.getElementById("detailDesc").textContent = p.desc;
  document.getElementById("detailInstallment").textContent = p.installment;
  document.getElementById("detailPrice").textContent = formatPrice(p.price);
  document.getElementById("detailOldPrice").textContent = p.oldPrice ? formatPrice(p.oldPrice) : "";

  // Küçük Galeri
  const gallery = p.gallery && p.gallery.length ? p.gallery : [p.img];
  document.getElementById("detailThumbs").innerHTML = gallery.map((src, idx) => `
    <img src="${src}" alt="" class="rounded border detail-thumb ${idx === 0 ? "active" : ""}" data-src="${src}">
  `).join("");

  // Varyantlar
  const variants = p.variants || ["Standart"];
  selectedDetailVariant = variants[0];
  document.getElementById("detailVariants").innerHTML = variants.map((v, idx) => `
    <button type="button" class="btn btn-sm ${idx === 0 ? "btn-primary" : "btn-outline-secondary"} variant-btn" data-variant="${v}">${v}</button>
  `).join("");

  // Taksit Tablosu
  const installments = [3, 6, 9];
  document.getElementById("installmentTableBody").innerHTML = installments.map(m => `
    <tr>
      <td>${m} Taksit</td>
      <td>${formatPrice(Math.round(p.price / m))}</td>
      <td>${formatPrice(p.price)}</td>
    </tr>
  `).join("");

  renderDetailReviews(p.id);
  detailModal.show();
}

document.getElementById("detailThumbs").addEventListener("click", (e) => {
  const thumb = e.target.closest(".detail-thumb");
  if (!thumb) return;
  document.getElementById("detailImg").src = thumb.dataset.src;
  document.querySelectorAll(".detail-thumb").forEach(el => el.classList.remove("active"));
  thumb.classList.add("active");
});

document.getElementById("detailVariants").addEventListener("click", (e) => {
  const btn = e.target.closest(".variant-btn");
  if (!btn) return;
  selectedDetailVariant = btn.dataset.variant;
  document.querySelectorAll(".variant-btn").forEach(el => {
    el.classList.remove("btn-primary");
    el.classList.add("btn-outline-secondary");
  });
  btn.classList.remove("btn-outline-secondary");
  btn.classList.add("btn-primary");
});

document.getElementById("detailAddToCartBtn").addEventListener("click", () => {
  if (activeDetailId) {
    addToCart(activeDetailId, selectedDetailVariant);
    detailModal.hide();
  }
});

document.getElementById("detailCompareBtn").addEventListener("click", () => {
  if (activeDetailId) toggleCompare(activeDetailId);
});

document.getElementById("reviewForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!activeDetailId) return;
  const author = document.getElementById("reviewAuthor").value.trim();
  const score = Number(document.getElementById("reviewScore").value);
  const text = document.getElementById("reviewText").value.trim();
  if (!author || !text) return;

  if (!userReviews[activeDetailId]) userReviews[activeDetailId] = [];
  userReviews[activeDetailId].unshift({ author, score, text, date: "Az önce" });
  localStorage.setItem("hf_reviews", JSON.stringify(userReviews));

  e.target.reset();
  renderDetailReviews(activeDetailId);
  showToast("Yorumunuz eklendi. Teşekkürler!", "success");
});

// Sipariş Geçmişi (Profil)
function renderOrders() {
  document.getElementById("orderCountBadge").textContent = orders.length;
  const container = document.getElementById("orderHistoryList");
  if (orders.length === 0) {
    container.innerHTML = `<div class="text-center text-muted py-4 small">Henüz tamamlanmış bir siparişiniz yok.</div>`;
    return;
  }
  container.innerHTML = orders.map(o => `
    <div class="card mb-2 border">
      <div class="card-body p-3">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <strong class="small">${o.id}</strong>
          <span class="badge bg-success-subtle text-success">${o.status}</span>
        </div>
        <div class="small text-muted mb-2">${o.date} • ${o.city} • ${o.itemCount} ürün</div>
        <div class="fw-bold text-success small">${formatPrice(o.total)}</div>
      </div>
    </div>
  `).join("");
}

// Ödeme Modalı
const checkoutModal = new bootstrap.Modal(document.getElementById("checkoutModal"));
document.getElementById("openCheckoutBtn").addEventListener("click", () => {
  const { total } = calculateCartTotals();
  document.getElementById("checkoutTotalDisplay").textContent = formatPrice(total);
  bootstrap.Offcanvas.getInstance(document.getElementById("cartOffcanvas"))?.hide();
  checkoutModal.show();
});

document.getElementById("checkoutCard").addEventListener("input", (e) => {
  let digits = e.target.value.replace(/\D/g, "").slice(0, 16);
  e.target.value = digits.replace(/(.{4})/g, "$1 ").trim();
});

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("checkoutName").value.trim();
  const { total } = calculateCartTotals();
  const itemCount = cart.reduce((s, i) => s + i.qty, 0);
  const orderId = `#HF-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  orders.unshift({
    id: orderId,
    date: new Date().toLocaleDateString("tr-TR"),
    city: document.getElementById("locationText").textContent,
    itemCount,
    total,
    status: "Hazırlanıyor"
  });
  localStorage.setItem("hf_orders", JSON.stringify(orders));
  document.getElementById("profileUserName").textContent = name || "Misafir Müşteri";

  cart = [];
  activeCoupon = null;
  saveCart();
  renderOrders();
  e.target.reset();
  checkoutModal.hide();
  showToast(`Siparişiniz alındı (${orderId})! Hesabım > Siparişlerim kısmından takip edebilirsiniz.`, "success");
});

// Canlı Arama Önerileri
const searchInput = document.getElementById("searchInput");
const searchDropdown = document.getElementById("searchDropdown");
const clearSearchBtn = document.getElementById("clearSearchBtn");

function renderSearchSuggestions(q) {
  if (!q) {
    searchDropdown.classList.add("d-none");
    return;
  }
  const matches = allProducts.filter(p =>
    p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  ).slice(0, 5);

  if (matches.length === 0) {
    searchDropdown.innerHTML = `<div class="p-3 small text-muted text-center">"${q}" için sonuç bulunamadı.</div>`;
  } else {
    searchDropdown.innerHTML = matches.map(p => `
      <div class="d-flex align-items-center gap-2 p-2 border-bottom search-suggestion-item open-detail" data-id="${p.id}">
        <img src="${p.img}" alt="${p.title}" class="rounded" style="width:40px;height:40px;object-fit:cover;">
        <div class="flex-grow-1">
          <div class="small fw-semibold">${p.title}</div>
          <div class="text-muted" style="font-size:0.75rem;">${p.category}</div>
        </div>
        <span class="small fw-bold text-success">${formatPrice(p.price)}</span>
      </div>
    `).join("");
  }
  searchDropdown.classList.remove("d-none");
}

function handleSearch() {
  searchQuery = searchInput.value.trim().toLowerCase();
  clearSearchBtn.classList.toggle("d-none", !searchQuery);
  renderSearchSuggestions(searchQuery);
  renderProducts();
}

searchInput.addEventListener("input", handleSearch);
document.getElementById("searchBtn").addEventListener("click", () => {
  handleSearch();
  searchDropdown.classList.add("d-none");
});
clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  handleSearch();
});

document.addEventListener("click", (e) => {
  if (!e.target.closest("#searchInput") && !e.target.closest("#searchDropdown")) {
    searchDropdown.classList.add("d-none");
  }
});

// Genel Event Listener'lar
categoryList.addEventListener("click", (e) => {
  const item = e.target.closest(".category-item");
  if (!item) return;
  const cat = item.dataset.category;
  activeCategory = activeCategory === cat ? null : cat;
  showOnlyFavorites = false;
  updateFavBadge();
  renderCategories();
  renderProducts();
});

document.getElementById("resetCategoryBtn").addEventListener("click", resetAllFilters);

activeFilterChips.addEventListener("click", (e) => {
  if (e.target.id === "clearAllChipsBtn") {
    resetAllFilters();
    return;
  }
  const btn = e.target.closest(".remove-chip-btn");
  if (!btn) return;
  const key = btn.dataset.key;
  if (key === "cat") activeCategory = null;
  if (key === "fav") showOnlyFavorites = false;
  if (key === "price") { priceRange = "all"; document.getElementById("priceRangeSelect").value = "all"; }
  if (key === "rating") { minRating = 0; document.getElementById("ratingFilterSelect").value = "0"; }
  if (key === "discount") { discountOnly = false; document.getElementById("discountOnlySwitch").checked = false; }
  if (key === "search") { searchQuery = ""; searchInput.value = ""; clearSearchBtn.classList.add("d-none"); }
  updateFavBadge();
  renderCategories();
  renderProducts();
});

document.body.addEventListener("click", (e) => {
  const addBtn = e.target.closest(".add-to-cart");
  if (addBtn) {
    addToCart(Number(addBtn.dataset.id));
    return;
  }
  const favBtn = e.target.closest(".toggle-fav");
  if (favBtn) {
    toggleFavorite(Number(favBtn.dataset.id));
    return;
  }
  const compBtn = e.target.closest(".toggle-compare");
  if (compBtn) {
    toggleCompare(Number(compBtn.dataset.id));
    return;
  }
  const remComp = e.target.closest(".remove-compare-btn");
  if (remComp) {
    toggleCompare(Number(remComp.dataset.id));
    return;
  }
  const detailEl = e.target.closest(".open-detail");
  if (detailEl) {
    searchDropdown.classList.add("d-none");
    openProductDetail(Number(detailEl.dataset.id));
    return;
  }
  const copyBtn = e.target.closest(".copy-coupon-btn");
  if (copyBtn) {
    const code = copyBtn.dataset.code;
    navigator.clipboard?.writeText(code).catch(() => {});
    document.getElementById("couponInput").value = code;
    showToast(`<strong>${code}</strong> kupon kodu kopyalandı!`, "info");
    return;
  }
  const quickCat = e.target.closest(".quick-cat-btn");
  if (quickCat) {
    activeCategory = quickCat.dataset.category;
    showOnlyFavorites = false;
    updateFavBadge();
    renderCategories();
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (e.target.id === "clearFiltersBtn") {
    resetAllFilters();
  }
  if (e.target.id === "removeCouponBtn") {
    activeCoupon = null;
    renderCart();
    showToast("Kupon kaldırıldı.", "secondary");
  }
});

document.querySelectorAll(".featured-add-btn").forEach(btn => {
  btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
});

document.getElementById("cartItems").addEventListener("click", (e) => {
  const btn = e.target.closest(".cart-qty-btn");
  if (!btn) return;
  updateCartQty(Number(btn.dataset.id), btn.dataset.variant, Number(btn.dataset.delta));
});

document.getElementById("applyCouponBtn").addEventListener("click", () => {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  if (COUPONS[code]) {
    activeCoupon = code;
    renderCart();
    showToast(`${COUPONS[code].label} uygulandı!`, "success");
  } else {
    showToast("Geçersiz kupon. Geçerli kodlar: FINAL10, HOSGELDIN15, KARGO", "warning");
  }
});

document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  activeCoupon = null;
  saveCart();
  showToast("Sepet temizlendi.", "secondary");
});

document.getElementById("clearCompareBtn").addEventListener("click", () => {
  compareList = [];
  localStorage.setItem("hf_compare", "[]");
  updateCompareUI();
  renderProducts();
});

document.getElementById("clearRecentBtn").addEventListener("click", () => {
  recentlyViewed = [];
  localStorage.setItem("hf_recent", "[]");
  renderRecentlyViewed();
});

document.getElementById("favFilterBtn").addEventListener("click", () => {
  showOnlyFavorites = !showOnlyFavorites;
  activeCategory = null;
  renderCategories();
  updateFavBadge();
  renderProducts();
});

document.getElementById("priceRangeSelect").addEventListener("change", (e) => {
  priceRange = e.target.value;
  renderProducts();
});

document.getElementById("ratingFilterSelect").addEventListener("change", (e) => {
  minRating = Number(e.target.value);
  renderProducts();
});

document.getElementById("discountOnlySwitch").addEventListener("change", (e) => {
  discountOnly = e.target.checked;
  renderProducts();
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

document.getElementById("locationBtn").addEventListener("click", () => {
  const cities = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"];
  const el = document.getElementById("locationText");
  const nextCity = cities[(cities.indexOf(el.textContent) + 1) % cities.length];
  el.textContent = nextCity;
  document.getElementById("profileCity").textContent = nextCity;
  showToast(`Teslimat şehri <strong>${nextCity}</strong> olarak güncellendi.`, "info");
});

document.getElementById("closeAnnouncement")?.addEventListener("click", () => {
  document.getElementById("topAnnouncement")?.remove();
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  if (!email) return;
  e.target.reset();
  showToast(`<strong>${email}</strong> bültenimize kaydedildi!`, "success");
});

// Yukarı Çık Butonu
const backToTopBtn = document.getElementById("backToTopBtn");
window.addEventListener("scroll", () => {
  backToTopBtn.classList.toggle("d-none", window.scrollY < 350);
});
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Flaş Fırsat Canlı Geri Sayım Sayacı
let flashSeconds = 4 * 3600 + 59 * 60 + 59;
const countdownEl = document.getElementById("flashCountdown");
if (countdownEl) {
  setInterval(() => {
    flashSeconds = flashSeconds > 0 ? flashSeconds - 1 : 5 * 3600;
    const h = String(Math.floor(flashSeconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((flashSeconds % 3600) / 60)).padStart(2, "0");
    const s = String(flashSeconds % 60).padStart(2, "0");
    countdownEl.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

// Tema (Açık / Koyu Mod) Yönetimi
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("theme", theme);
  if (theme === "dark") {
    themeIcon.className = "bi bi-sun";
    themeToggleBtn.title = "Açık temaya geç";
  } else {
    themeIcon.className = "bi bi-moon-stars";
    themeToggleBtn.title = "Koyu temaya geç";
  }
}

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggleBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-bs-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Açılış Ekranı (2 saniye)
const splashScreen = document.getElementById("splashScreen");
if (splashScreen) {
  setTimeout(() => {
    splashScreen.classList.add("fade-out");
    setTimeout(() => splashScreen.remove(), 400);
  }, 2000);
}

// İlk Yükleme
renderCategories();
updateFavBadge();
updateCompareUI();
renderProducts();
renderCart();
renderRecentlyViewed();
renderOrders();
