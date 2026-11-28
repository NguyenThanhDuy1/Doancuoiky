const STORAGE_KEY_CART = "2611bookstore:cart";
const catalog = Array.isArray(window.BOOK_CATALOG) ? window.BOOK_CATALOG : [];
const coverPaths = window.BOOK_COVER_PATHS || {};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function formatPrice(price) {
  return `${new Intl.NumberFormat("vi-VN").format(price)}₫`;
}

function readProducts() {
  try {
    const stored = localStorage.getItem("2611bookstore:products");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (error) {
    console.error("Không thể đọc danh sách sản phẩm từ localStorage.", error);
  }
  return catalog;
}

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY_CART) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored
      .filter((item) => item && typeof item.id === "string" && Number(item.quantity) > 0)
      .map((item) => ({ id: item.id, quantity: Number(item.quantity) }));
  } catch (error) {
    console.error("Không thể đọc giỏ hàng từ localStorage.", error);
    return [];
  }
}

function getCoverPath(product) {
  const rootPath = coverPaths[product.cover] || "assets/mat-biec.png";
  return `../${rootPath}`;
}

function showToast(message) {
  const region = document.querySelector("#detail-toast-region");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

function updateCartCount() {
  const count = readCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelector("#detail-cart-count").textContent = String(count);
}

function addToCart(productId, quantity) {
  const cart = readCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += quantity;
  else cart.push({ id: productId, quantity });

  try {
    localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
  } catch (error) {
    console.error("Không thể lưu giỏ hàng.", error);
    showToast("Trình duyệt không thể lưu giỏ hàng.");
    return;
  }
  updateCartCount();
  showToast(`Đã thêm ${quantity} cuốn vào giỏ hàng.`);
}

function renderRelated(products, currentProduct) {
  const related = products
    .filter((product) => product.id !== currentProduct.id)
    .sort((a, b) => {
      const aMatch = a.category === currentProduct.category ? 1 : 0;
      const bMatch = b.category === currentProduct.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 4);

  document.querySelector("#detail-related-grid").innerHTML = related.map((product) => `
    <article class="detail-related-card">
      <a href="book-detail.html?id=${encodeURIComponent(product.id)}">
        <div class="detail-related-cover">
          <img src="${getCoverPath(product)}" alt="Bìa sách ${escapeHTML(product.title)}" loading="lazy">
        </div>
        <h3>${escapeHTML(product.title)}</h3>
        <p>${formatPrice(product.price)}</p>
      </a>
    </article>
  `).join("");
}

const products = readProducts();
const productId = new URLSearchParams(window.location.search).get("id");
const product = products.find((item) => item.id === productId);
const detailShell = document.querySelector("#book-detail-shell");

if (!product) {
  detailShell.innerHTML = `
    <div class="detail-not-found">
      <div>
        <p class="eyebrow">Không tìm thấy sách</p>
        <h1>Cuốn sách này không tồn tại.</h1>
        <a class="button button-primary" href="../index.html#products">Quay về cửa hàng</a>
      </div>
    </div>
  `;
  document.querySelector("#detail-breadcrumb-current").textContent = "Không tìm thấy";
  renderRelated(products, { id: "" });
} else {
  const discount = product.oldPrice > product.price
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  document.title = `${product.title} - 2611 Bookstore`;
  document.querySelector("#detail-breadcrumb-current").textContent = product.title;
  detailShell.innerHTML = `
    <div class="detail-gallery">
      ${product.badge ? `<span class="detail-badge">${escapeHTML(product.badge)}</span>` : ""}
      <img class="detail-main-cover" src="${getCoverPath(product)}" alt="Bìa sách ${escapeHTML(product.title)}">
    </div>
    <div class="detail-purchase">
      <p class="detail-category">${escapeHTML(product.category)} · ${escapeHTML(product.type)}</p>
      <h1>${escapeHTML(product.title)}</h1>
      <p class="detail-author">Tác giả: <strong>${escapeHTML(product.author)}</strong></p>
      <div class="detail-rating" aria-label="Đánh giá ${escapeHTML(product.rating)} trên 5 sao">
        ★★★★★ <span>${escapeHTML(product.rating)} · độc giả yêu thích</span>
      </div>
      <div class="detail-price-row">
        <strong class="detail-price">${formatPrice(product.price)}</strong>
        ${discount ? `<span class="detail-old-price">${formatPrice(product.oldPrice)}</span><span class="detail-discount">-${discount}%</span>` : ""}
      </div>
      <p class="detail-description">${escapeHTML(product.description)}</p>
      <div class="detail-actions">
        <div class="quantity-picker" aria-label="Số lượng">
          <button type="button" id="detail-minus" aria-label="Giảm số lượng">−</button>
          <span id="detail-quantity" aria-live="polite">1</span>
          <button type="button" id="detail-plus" aria-label="Tăng số lượng">+</button>
        </div>
        <button class="button button-primary detail-add-button" type="button" id="detail-add-cart">
          Thêm vào giỏ <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  `;

  let quantity = 1;
  const quantityOutput = detailShell.querySelector("#detail-quantity");
  detailShell.querySelector("#detail-minus").addEventListener("click", () => {
    quantity = Math.max(1, quantity - 1);
    quantityOutput.textContent = String(quantity);
  });
  detailShell.querySelector("#detail-plus").addEventListener("click", () => {
    quantity = Math.min(99, quantity + 1);
    quantityOutput.textContent = String(quantity);
  });
  detailShell.querySelector("#detail-add-cart").addEventListener("click", () => {
    addToCart(product.id, quantity);
  });

  renderRelated(products, product);
}

updateCartCount();
