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
  { title: "Akıllı Saat Pro S5", rating: "4.8 (124)", installment: "Peşin fiyatına 6 taksit", price: "4.299 TL", img: "https://picsum.photos/seed/p1/400/300" },
  { title: "Kablosuz Mekanik Klavye", rating: "4.7 (89)", installment: "Peşin fiyatına 3 taksit", price: "1.850 TL", img: "https://picsum.photos/seed/p2/400/300" },
  { title: "4K Ultra HD Monitör 27\"", rating: "4.9 (210)", installment: "Peşin fiyatına 9 taksit", price: "9.499 TL", img: "https://picsum.photos/seed/p3/400/300" },
  { title: "Koşu Ayakkabısı Air", rating: "4.6 (64)", installment: "Peşin fiyatına 4 taksit", price: "2.799 TL", img: "https://picsum.photos/seed/p4/400/300" },
  { title: "Espresso Kahve Makinesi", rating: "4.8 (152)", installment: "Peşin fiyatına 6 taksit", price: "6.190 TL", img: "https://picsum.photos/seed/p5/400/300" },
  { title: "Bluetooth Hoparlör Mini", rating: "4.5 (47)", installment: "Peşin fiyatına 3 taksit", price: "1.199 TL", img: "https://picsum.photos/seed/p6/400/300" },
  { title: "Sırt Çantası Su Geçirmez", rating: "4.7 (98)", installment: "Peşin fiyatına 3 taksit", price: "899 TL", img: "https://picsum.photos/seed/p7/400/300" },
  { title: "Oyun Faresi 16000 DPI", rating: "4.9 (315)", installment: "Peşin fiyatına 4 taksit", price: "1.450 TL", img: "https://picsum.photos/seed/p8/400/300" }
];

const categoryList = document.getElementById("categoryList");
categoryList.innerHTML = categories.map(c => `
  <div class="category-item text-center p-2 border rounded-3 bg-body shadow-sm flex-shrink-0">
    <img src="${c.img}" alt="${c.name}" class="rounded-circle mb-2">
    <div class="small fw-semibold">${c.name}</div>
  </div>
`).join("");

const productGrid = document.getElementById("productGrid");
function renderProducts(list) {
  productGrid.innerHTML = list.map(p => `
    <div class="col">
      <div class="card h-100 product-card shadow-sm border-0">
        <img src="${p.img}" class="card-img-top" alt="${p.title}">
        <div class="card-body d-flex flex-column">
          <h6 class="card-title fw-semibold mb-1">${p.title}</h6>
          <div class="text-warning small mb-1"><i class="bi bi-star-fill"></i> ${p.rating}</div>
          <div class="text-muted small mb-3">${p.installment}</div>
          <div class="mt-auto d-flex align-items-center justify-content-between">
            <span class="product-price">${p.price}</span>
            <button class="btn btn-sm btn-outline-primary add-to-cart">Sepete Ekle</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

renderProducts(products);

let cartCount = 0;
productGrid.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart")) {
    cartCount++;
    document.getElementById("cartCount").textContent = cartCount;
  }
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  renderProducts(products.filter(p => p.title.toLowerCase().includes(q)));
});

document.getElementById("locationBtn").addEventListener("click", () => {
  const cities = ["İstanbul", "Ankara", "İzmir", "Bursa"];
  const el = document.getElementById("locationText");
  el.textContent = cities[(cities.indexOf(el.textContent) + 1) % cities.length];
});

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
