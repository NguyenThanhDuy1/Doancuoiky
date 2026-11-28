const STORAGE_KEYS = {
  products: "2611bookstore:products",
  cart: "2611bookstore:cart",
  favorites: "2611bookstore:favorites",
  users: "2611bookstore:demo-users",
  session: "2611bookstore:demo-session",
  feedback: "2611bookstore:feedback",
  orders: "2611bookstore:demo-orders"
};

const seedProducts = [
  {
    id: "mat-biec",
    title: "Mắt Biếc",
    author: "Nguyễn Nhật Ánh",
    category: "Văn học",
    type: "Sách giấy",
    price: 99000,
    oldPrice: 120000,
    badge: "Được yêu thích",
    rating: "4.9",
    cover: "mat-biec",
    description: "Một câu chuyện dịu dàng về tình bạn, tuổi trẻ và những điều đôi khi chỉ có thể hiểu khi đã đi qua."
  },
  {
    id: "nha-gia-kim",
    title: "Nhà Giả Kim",
    author: "Paulo Coelho",
    category: "Văn học",
    type: "Sách giấy",
    price: 85000,
    oldPrice: 105000,
    badge: "Gợi ý",
    rating: "4.8",
    cover: "nha-gia-kim",
    description: "Hành trình khám phá ước mơ và lắng nghe tiếng gọi bên trong mình qua chuyến phiêu lưu của Santiago."
  },
  {
    id: "tuoi-tre",
    title: "Tuổi Trẻ Đáng Giá Bao Nhiêu",
    author: "Rosie Nguyễn",
    category: "Kỹ năng",
    type: "Sách giấy",
    price: 79000,
    oldPrice: 99000,
    badge: "Góc sinh viên",
    rating: "4.8",
    cover: "tuoi-tre",
    description: "Những gợi mở gần gũi về học tập, trải nghiệm và cách chủ động tạo nên một tuổi trẻ ý nghĩa."
  },
  {
    id: "cay-cam-ngot",
    title: "Cây Cam Ngọt Của Tôi",
    author: "José Mauro de Vasconcelos",
    category: "Văn học",
    type: "Sách giấy",
    price: 109000,
    oldPrice: 129000,
    badge: "",
    rating: "4.9",
    cover: "cam-ngot",
    description: "Câu chuyện giàu cảm xúc về tuổi thơ, trí tưởng tượng và sự ấm áp có thể tìm thấy trong những điều bình dị."
  },
  {
    id: "de-men",
    title: "Dế Mèn Phiêu Lưu Ký",
    author: "Tô Hoài",
    category: "Văn học",
    type: "Sách giấy",
    price: 65000,
    oldPrice: 78000,
    badge: "",
    rating: "4.7",
    cover: "de-men",
    description: "Tác phẩm phiêu lưu kinh điển theo chân Dế Mèn qua những chuyến đi và bài học về tình bạn, lòng dũng cảm."
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits — Thay Đổi Tí Hon",
    author: "James Clear",
    category: "Kỹ năng",
    type: "Sách giấy",
    price: 159000,
    oldPrice: 189000,
    badge: "Bán chạy",
    rating: "4.9",
    cover: "atomic",
    description: "Các phương pháp xây dựng thói quen nhỏ, bền vững để hỗ trợ việc học tập và những mục tiêu dài hạn."
  },
  {
    id: "psychology-money",
    title: "Tâm Lý Học Về Tiền",
    author: "Morgan Housel",
    category: "Kinh tế",
    type: "Sách giấy",
    price: 139000,
    oldPrice: 169000,
    badge: "Góc sinh viên",
    rating: "4.8",
    cover: "psychology",
    description: "Những câu chuyện ngắn giúp người đọc suy nghĩ về hành vi, lựa chọn và cảm xúc xoay quanh tiền bạc."
  },
  {
    id: "hoang-tu-be",
    title: "Hoàng Tử Bé",
    author: "Antoine de Saint-Exupéry",
    category: "Ebook",
    type: "Ebook · PDF demo",
    price: 39000,
    oldPrice: 49000,
    badge: "Ebook",
    rating: "4.9",
    cover: "hoang-tu-be",
    description: "Một câu chuyện giàu hình ảnh và suy ngẫm về tình bạn, sự quan tâm và cách nhìn thế giới bằng trái tim."
  }
];

const coverImagePaths = {
  "mat-biec": "assets/mat-biec.png",
  "nha-gia-kim": "assets/nha-gia-kim.png",
  "tuoi-tre": "assets/tuoi-tre-dang-gia-bao-nhieu.png",
  "cam-ngot": "assets/cay-cam-ngot-cua-toi.png",
  "de-men": "assets/de-men-phieu-luu-ky.png",
  "atomic": "assets/atomic-habits.png",
  "psychology": "assets/tam-ly-hoc-ve-tien.png",
  "hoang-tu-be": "assets/hoang-tu-be.png"
};

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const cartDrawer = document.querySelector("#cart-drawer");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const toastRegion = document.querySelector("#toast-region");
const accountDialog = document.querySelector("#account-dialog");
const accountContent = document.querySelector("#account-dialog-content");
const productDialog = document.querySelector("#product-dialog");
const productDetailContent = document.querySelector("#product-detail-content");
const checkoutDialog = document.querySelector("#checkout-dialog");

function showToast(message, isError) {
  const toast = document.createElement("div");
  toast.className = isError ? "toast is-error" : "toast";
  toast.setAttribute("role", isError ? "alert" : "status");
  toast.textContent = message;
  toastRegion.append(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

function readJSON(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch (error) {
    console.error(`Không thể đọc dữ liệu "${key}" từ localStorage.`, error);
    showToast("Không đọc được dữ liệu đã lưu. Website sẽ dùng dữ liệu mẫu cho phiên này.", true);
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Không thể lưu dữ liệu "${key}" vào localStorage.`, error);
    showToast("Trình duyệt không thể lưu dữ liệu. Hãy kiểm tra dung lượng hoặc cài đặt lưu trữ.", true);
    return false;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function isProductList(value) {
  return Array.isArray(value) && value.length >= 5 && value.every((product) =>
    product &&
    typeof product.id === "string" &&
    typeof product.title === "string" &&
    typeof product.author === "string" &&
    typeof product.category === "string" &&
    typeof product.type === "string" &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    typeof product.oldPrice === "number" &&
    typeof product.cover === "string" &&
    typeof product.description === "string"
  );
}

const storedProducts = readJSON(STORAGE_KEYS.products, null);
let products = isProductList(storedProducts) ? storedProducts : seedProducts;
if (!isProductList(storedProducts)) {
  if (storedProducts !== null) {
    console.error("Danh sách sản phẩm đã lưu không đúng định dạng; khôi phục 8 sản phẩm mẫu.");
  }
  writeJSON(STORAGE_KEYS.products, products);
}

const storedCart = readJSON(STORAGE_KEYS.cart, []);
let cart = Array.isArray(storedCart)
  ? storedCart
      .filter((item) => item && typeof item.id === "string" && Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0)
      .map((item) => ({ id: item.id, quantity: Number(item.quantity) }))
  : [];
if (!Array.isArray(storedCart) || cart.length !== storedCart.length) {
  console.error("Một số mục trong giỏ hàng đã lưu không đúng định dạng; đã loại bỏ dữ liệu không hợp lệ.");
  writeJSON(STORAGE_KEYS.cart, cart);
}

const storedFavorites = readJSON(STORAGE_KEYS.favorites, []);
let favorites = Array.isArray(storedFavorites) ? storedFavorites.filter((id) => typeof id === "string") : [];
if (!Array.isArray(storedFavorites) || favorites.length !== storedFavorites.length) {
  console.error("Danh sách yêu thích đã lưu không đúng định dạng; đã loại bỏ dữ liệu không hợp lệ.");
  writeJSON(STORAGE_KEYS.favorites, favorites);
}

const storedUsers = readJSON(STORAGE_KEYS.users, []);
let users = Array.isArray(storedUsers)
  ? storedUsers.filter((user) => user && typeof user.name === "string" && typeof user.email === "string" && typeof user.password === "string")
  : [];
if (!Array.isArray(storedUsers) || users.length !== storedUsers.length) {
  console.error("Một số tài khoản demo đã lưu không đúng định dạng; đã loại bỏ dữ liệu không hợp lệ.");
  writeJSON(STORAGE_KEYS.users, users);
}

let activeCategory = "Tất cả";
const storedSession = readJSON(STORAGE_KEYS.session, "");
let currentUserEmail = typeof storedSession === "string" ? storedSession : "";
if (currentUserEmail !== storedSession) {
  console.error("Phiên đăng nhập demo đã lưu không đúng định dạng; đăng xuất phiên không hợp lệ.");
}

const formatPrice = (price) => `${new Intl.NumberFormat("vi-VN").format(price)}₫`;
const productById = (id) => products.find((product) => product.id === id);

function coverMarkup(product, extraClass) {
  const safeCover = /^[a-z0-9-]+$/.test(product.cover) ? product.cover : "mat-biec";
  const imagePath = coverImagePaths[safeCover] || coverImagePaths["mat-biec"];
  return `<img class="cover-art cover-${safeCover} ${extraClass || ""}" src="${imagePath}" alt="Bìa sách ${escapeHTML(product.title)}" loading="lazy">`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("vi");
  const visibleProducts = products
    .filter((product) => activeCategory === "Tất cả" || product.category === activeCategory)
    .filter((product) => `${product.title} ${product.author} ${product.category}`.toLocaleLowerCase("vi").includes(query));

  if (sortSelect.value === "price-low") visibleProducts.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visibleProducts.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "title") visibleProducts.sort((a, b) => a.title.localeCompare(b.title, "vi"));

  productGrid.innerHTML = visibleProducts.map((product, index) => {
    const discount = product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;
    return `
      <article class="product-card" data-product-id="${escapeHTML(product.id)}" style="animation-delay:${Math.min(index, 7) * 35}ms">
        <div class="product-visual">
          ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ""}
          <button class="favorite-button ${favorites.includes(product.id) ? "is-favorite" : ""}" type="button" data-action="favorite" data-id="${escapeHTML(product.id)}" aria-label="${favorites.includes(product.id) ? "Bỏ khỏi" : "Thêm vào"} yêu thích: ${escapeHTML(product.title)}" aria-pressed="${favorites.includes(product.id)}">♡</button>
          <button class="cover-button" type="button" data-action="details" data-id="${escapeHTML(product.id)}" aria-label="Xem chi tiết ${escapeHTML(product.title)}">${coverMarkup(product)}</button>
        </div>
        <div class="product-info">
          <div class="product-meta"><span class="product-category">${escapeHTML(product.category)}</span><span class="product-type">${escapeHTML(product.type)}</span></div>
          <h3 class="product-name"><button class="product-title-button" type="button" data-action="details" data-id="${escapeHTML(product.id)}">${escapeHTML(product.title)}</button></h3>
          <p class="product-author">${escapeHTML(product.author)}</p>
          <div class="product-rating" aria-label="Đánh giá ${escapeHTML(product.rating)} trên 5 sao">★★★★★ <span>${escapeHTML(product.rating)} · độc giả yêu thích</span></div>
          <div class="product-buy-row">
            <span class="price-stack">
              <span class="product-price">${formatPrice(product.price)}</span>
              ${discount ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ""}
            </span>
            <span class="product-actions">
              <button class="detail-button" type="button" data-action="details" data-id="${escapeHTML(product.id)}">Chi tiết</button>
              <button class="add-cart-button" type="button" data-action="add-cart" data-id="${escapeHTML(product.id)}" aria-label="Thêm ${escapeHTML(product.title)} vào giỏ">+ Giỏ</button>
            </span>
          </div>
        </div>
      </article>
    `;
  }).join("");

  resultCount.textContent = `Đang hiển thị ${visibleProducts.length} / ${products.length} cuốn sách`;
  emptyState.hidden = visibleProducts.length > 0;
}

function saveCart() {
  writeJSON(STORAGE_KEYS.cart, cart);
  renderCart();
}

function addToCart(productId) {
  const product = productById(productId);
  if (!product) {
    showToast("Không tìm thấy sản phẩm này.", true);
    return;
  }
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
  showToast(`Đã thêm “${product.title}” vào giỏ hàng.`);
}

function getCartCount() {
  return cart.reduce((total, item) => total + Math.max(0, Number(item.quantity) || 0), 0);
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = productById(item.id);
    return total + (product ? product.price * Math.max(0, Number(item.quantity) || 0) : 0);
  }, 0);
}

function renderCart() {
  const validItems = cart.filter((item) => productById(item.id) && Number(item.quantity) > 0);
  if (validItems.length !== cart.length) {
    cart = validItems;
    writeJSON(STORAGE_KEYS.cart, cart);
  }

  const count = getCartCount();
  document.querySelector("#cart-count").textContent = String(count);
  document.querySelector("#drawer-count").textContent = `(${count})`;
  document.querySelector("#cart-subtotal").textContent = formatPrice(getCartTotal());
  document.querySelector("#checkout-total").textContent = formatPrice(getCartTotal());
  cartEmpty.hidden = cart.length > 0;
  cartSummary.hidden = cart.length === 0;

  cartItems.innerHTML = cart.map((item) => {
    const product = productById(item.id);
    return `
      <div class="cart-line">
        <img class="mini-cover" src="${coverImagePaths[product.cover] || coverImagePaths["mat-biec"]}" alt="" loading="lazy">
        <div>
          <h3 class="cart-line-title">${escapeHTML(product.title)}</h3>
          <p class="cart-line-price">${formatPrice(product.price)}</p>
          <div class="quantity-control" aria-label="Số lượng ${escapeHTML(product.title)}">
            <button type="button" data-cart-action="decrease" data-id="${escapeHTML(product.id)}" aria-label="Giảm số lượng">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-cart-action="increase" data-id="${escapeHTML(product.id)}" aria-label="Tăng số lượng">+</button>
          </div>
        </div>
        <button class="remove-item" type="button" data-cart-action="remove" data-id="${escapeHTML(product.id)}" aria-label="Xóa ${escapeHTML(product.title)}">×</button>
      </div>
    `;
  }).join("");
}

function openCart() {
  renderCart();
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.hidden = false;
  document.body.classList.add("drawer-open");
  requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible"));
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.classList.remove("is-visible");
  document.body.classList.remove("drawer-open");
  window.setTimeout(() => { drawerBackdrop.hidden = true; }, 250);
}

function openProductDetails(productId) {
  const product = productById(productId);
  if (!product) {
    showToast("Không tìm thấy sản phẩm này.", true);
    return;
  }
  productDetailContent.innerHTML = `
    <div class="detail-cover-stage">${coverMarkup(product)}</div>
    <div class="detail-copy">
      <p class="eyebrow">${escapeHTML(product.category)} · ${escapeHTML(product.type)}</p>
      <h2 id="detail-title">${escapeHTML(product.title)}</h2>
      <p class="detail-author">Tác giả: ${escapeHTML(product.author)}</p>
      <p class="detail-price">${formatPrice(product.price)}</p>
      <p class="detail-description">${escapeHTML(product.description)}</p>
      <button class="button button-primary" type="button" data-action="add-cart" data-id="${escapeHTML(product.id)}">Thêm vào giỏ <span aria-hidden="true">→</span></button>
    </div>
  `;
  productDialog.showModal();
}

function renderAccount(mode) {
  const activeMode = mode || "login";
  const user = users.find((item) => item.email === currentUserEmail);
  if (activeMode === "account" && user) {
    accountContent.innerHTML = `
      <p class="eyebrow">Tài khoản demo</p>
      <h2 id="account-dialog-title">Xin chào, <em>${escapeHTML(user.name.split(" ")[0])}.</em></h2>
      <p class="account-description">Bạn đang dùng tài khoản mô phỏng trên trình duyệt này.</p>
      <div class="account-signed-in">
        <strong>${escapeHTML(user.name)}</strong>
        <span>${escapeHTML(user.email)}</span>
        <button class="button button-quiet" type="button" data-account-mode="change">Đổi mật khẩu</button>
        <button class="button button-primary" type="button" data-account-action="logout">Đăng xuất</button>
      </div>
      <p class="account-warning">Chỉ dùng thông tin giả lập cho bài tập. Dữ liệu tài khoản được lưu cục bộ và không an toàn để dùng mật khẩu thật.</p>
    `;
    return;
  }

  if (activeMode === "change" && !user) {
    accountContent.innerHTML = `
      <p class="eyebrow">Tài khoản demo</p>
      <h2 id="account-dialog-title">Đổi <em>mật khẩu.</em></h2>
      <p class="account-description">Bạn cần đăng nhập trước khi đổi mật khẩu demo.</p>
      <button class="button button-primary" type="button" data-account-mode="login">Đăng nhập <span aria-hidden="true">→</span></button>
    `;
    return;
  }

  const isRegister = activeMode === "register";
  const isChange = activeMode === "change";
  const heading = isRegister ? "Tạo tài khoản." : isChange ? "Đổi mật khẩu." : "Chào mừng bạn.";
  const subheading = isRegister ? "Đăng ký để lưu trải nghiệm đọc của bạn." : isChange ? "Cập nhật mật khẩu của tài khoản demo." : "Đăng nhập để tiếp tục hành trình đọc.";

  accountContent.innerHTML = `
    <p class="eyebrow">2611 BOOKSTORE · TÀI KHOẢN DEMO</p>
    <h2 id="account-dialog-title">${escapeHTML(heading)}</h2>
    <p class="account-description">${escapeHTML(subheading)}</p>
    ${!isChange ? `
      <div class="account-tabs" role="tablist" aria-label="Chọn đăng nhập hoặc đăng ký">
        <button class="account-tab ${!isRegister ? "is-active" : ""}" type="button" data-account-mode="login" role="tab" aria-selected="${!isRegister}">Đăng nhập</button>
        <button class="account-tab ${isRegister ? "is-active" : ""}" type="button" data-account-mode="register" role="tab" aria-selected="${isRegister}">Đăng ký</button>
      </div>
    ` : ""}
    <form class="account-form" id="account-form" data-mode="${activeMode}">
      ${isRegister ? `
        <label for="account-name">Tên hiển thị</label>
        <input id="account-name" name="name" autocomplete="name" required minlength="2">
      ` : ""}
      ${isChange ? `
        <label for="old-password">Mật khẩu hiện tại</label>
        <input id="old-password" name="oldPassword" type="password" autocomplete="current-password" required>
      ` : ""}
      <label for="account-email">Email</label>
      <input id="account-email" name="email" type="email" autocomplete="email" ${isChange ? `value="${escapeHTML(user.email)}" readonly` : "required"}>
      <label for="account-password">${isChange ? "Mật khẩu mới" : "Mật khẩu"} </label>
      <input id="account-password" name="password" type="password" autocomplete="${isChange ? "new-password" : isRegister ? "new-password" : "current-password"}" minlength="6" required>
      ${isChange ? `
        <label for="confirm-password">Nhập lại mật khẩu mới</label>
        <input id="confirm-password" name="confirmPassword" type="password" autocomplete="new-password" minlength="6" required>
      ` : ""}
      <button class="button button-primary" type="submit">${isRegister ? "Tạo tài khoản" : isChange ? "Lưu mật khẩu mới" : "Đăng nhập"} <span aria-hidden="true">→</span></button>
      <p class="account-status" id="account-status" aria-live="polite"></p>
    </form>
    <p class="account-warning">Đây là chức năng mô phỏng bằng localStorage. Không nhập mật khẩu thật hoặc thông tin nhạy cảm.</p>
  `;
}

function setAccountStatus(message, isError) {
  const status = accountContent.querySelector("#account-status");
  if (!status) return;
  status.textContent = message;
  status.classList.toggle("is-error", Boolean(isError));
}

function openAccount(mode) {
  renderAccount(mode || (users.some((user) => user.email === currentUserEmail) ? "account" : "login"));
  accountDialog.showModal();
}

function updateAccountLabel() {
  const user = users.find((item) => item.email === currentUserEmail);
  document.querySelector("#account-label").textContent = user ? user.name.split(" ")[0] : "Tài khoản";
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    const card = event.target.closest(".product-card");
    if (card) openProductDetails(card.dataset.productId);
    return;
  }
  const productId = button.dataset.id;
  if (button.dataset.action === "add-cart") addToCart(productId);
  if (button.dataset.action === "details") openProductDetails(productId);
  if (button.dataset.action === "favorite") {
    favorites = favorites.includes(productId)
      ? favorites.filter((id) => id !== productId)
      : [...favorites, productId];
    writeJSON(STORAGE_KEYS.favorites, favorites);
    renderProducts();
    showToast(favorites.includes(productId) ? "Đã lưu vào danh sách yêu thích." : "Đã bỏ khỏi danh sách yêu thích.");
  }
});

productDetailContent.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="add-cart"]');
  if (button) addToCart(button.dataset.id);
});

document.querySelectorAll(".filter-tab").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      const selected = tab === button;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
  });
});

document.querySelectorAll("[data-category-jump]").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.categoryJump;
    const matchingTab = [...document.querySelectorAll(".filter-tab")].find((tab) => tab.dataset.filter === category);
    if (matchingTab) matchingTab.click();
    document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProducts();
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelector("#cart-button").addEventListener("click", openCart);
document.querySelector("#cart-close").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.querySelector("#continue-shopping").addEventListener("click", closeCart);
document.querySelector("#cart-items").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-cart-action]");
  if (!button) return;
  const item = cart.find((entry) => entry.id === button.dataset.id);
  if (!item) return;
  if (button.dataset.cartAction === "increase") item.quantity += 1;
  if (button.dataset.cartAction === "decrease") item.quantity -= 1;
  if (button.dataset.cartAction === "remove" || item.quantity <= 0) {
    cart = cart.filter((entry) => entry.id !== button.dataset.id);
  }
  saveCart();
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Giỏ hàng đang trống.", true);
    return;
  }
  document.querySelector("#checkout-total").textContent = formatPrice(getCartTotal());
  closeCart();
  checkoutDialog.showModal();
});

document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const order = {
    id: `2611-${Date.now()}`,
    name: String(formData.get("name")).trim(),
    phone: String(formData.get("phone")).trim(),
    address: String(formData.get("address")).trim(),
    items: cart.map((item) => ({ ...item })),
    total: getCartTotal(),
    createdAt: new Date().toISOString()
  };
  const orders = readJSON(STORAGE_KEYS.orders, []);
  if (!Array.isArray(orders)) {
    console.error("Danh sách đơn demo đã lưu không đúng định dạng.");
    showToast("Không thể tạo đơn do dữ liệu đơn hàng bị lỗi.", true);
    return;
  }
  if (!writeJSON(STORAGE_KEYS.orders, [...orders, order])) return;
  cart = [];
  saveCart();
  form.reset();
  checkoutDialog.close();
  showToast(`Đã tạo đơn hàng demo ${order.id}.`);
});

document.querySelector("#feedback-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const feedback = {
    name: String(formData.get("name")).trim(),
    email: String(formData.get("email")).trim(),
    message: String(formData.get("message")).trim(),
    createdAt: new Date().toISOString()
  };
  const savedFeedback = readJSON(STORAGE_KEYS.feedback, []);
  if (!Array.isArray(savedFeedback)) {
    console.error("Danh sách góp ý đã lưu không đúng định dạng.");
    showToast("Không thể lưu góp ý do dữ liệu hiện có bị lỗi.", true);
    return;
  }
  if (!writeJSON(STORAGE_KEYS.feedback, [...savedFeedback, feedback])) return;
  form.reset();
  showToast("Cảm ơn bạn! Góp ý đã được lưu trên trình duyệt này.");
});

document.querySelector("#account-button").addEventListener("click", () => openAccount());
document.querySelector("#change-password-link").addEventListener("click", () => openAccount("change"));

accountContent.addEventListener("click", (event) => {
  const modeButton = event.target.closest("[data-account-mode]");
  if (modeButton) {
    renderAccount(modeButton.dataset.accountMode);
    return;
  }
  const actionButton = event.target.closest("[data-account-action]");
  if (actionButton && actionButton.dataset.accountAction === "logout") {
    currentUserEmail = "";
    writeJSON(STORAGE_KEYS.session, currentUserEmail);
    updateAccountLabel();
    renderAccount("login");
    showToast("Bạn đã đăng xuất khỏi tài khoản demo.");
  }
});

accountContent.addEventListener("submit", (event) => {
  if (event.target.id !== "account-form") return;
  event.preventDefault();
  const form = event.target;
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const mode = form.dataset.mode;
  const email = String(formData.get("email")).trim().toLowerCase();
  const password = String(formData.get("password"));

  if (mode === "register") {
    const name = String(formData.get("name")).trim();
    if (users.some((user) => user.email.toLowerCase() === email)) {
      setAccountStatus("Email này đã có tài khoản demo. Hãy đăng nhập.", true);
      return;
    }
    const updatedUsers = [...users, { name, email, password }];
    if (!writeJSON(STORAGE_KEYS.users, updatedUsers)) return;
    users = updatedUsers;
    currentUserEmail = email;
    writeJSON(STORAGE_KEYS.session, currentUserEmail);
    updateAccountLabel();
    renderAccount("account");
    showToast("Tạo tài khoản demo thành công.");
    return;
  }

  const user = users.find((item) => item.email.toLowerCase() === email);
  if (mode === "login") {
    if (!user || user.password !== password) {
      setAccountStatus("Email hoặc mật khẩu chưa đúng.", true);
      return;
    }
    currentUserEmail = user.email;
    writeJSON(STORAGE_KEYS.session, currentUserEmail);
    updateAccountLabel();
    renderAccount("account");
    showToast(`Chào mừng bạn, ${user.name.split(" ")[0]}!`);
    return;
  }

  if (mode === "change") {
    if (!user || user.email !== currentUserEmail || user.password !== String(formData.get("oldPassword"))) {
      setAccountStatus("Mật khẩu hiện tại chưa đúng. Hãy kiểm tra lại.", true);
      return;
    }
    if (password !== String(formData.get("confirmPassword"))) {
      setAccountStatus("Mật khẩu nhập lại chưa trùng khớp.", true);
      return;
    }
    const updatedUsers = users.map((item) => item.email === user.email ? { ...item, password } : item);
    if (!writeJSON(STORAGE_KEYS.users, updatedUsers)) return;
    users = updatedUsers;
    renderAccount("account");
    showToast("Đã đổi mật khẩu tài khoản demo.");
  }
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

[productDialog, accountDialog, checkoutDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.querySelector("#mobile-menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const mobileNav = document.querySelector("#mobile-nav");
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  mobileNav.hidden = isExpanded;
});

document.querySelector("#mobile-nav").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    document.querySelector("#mobile-nav").hidden = true;
    document.querySelector("#mobile-menu-toggle").setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) closeCart();
});

renderProducts();
renderCart();
updateAccountLabel();
