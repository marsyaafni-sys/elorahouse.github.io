const products = [];
let currentCatalogueCategory = "All Products";
let currentCatalogueQuery = "";

let wishlist = JSON.parse(localStorage.getItem("eloraWishlist") || "[]");
let cart = JSON.parse(localStorage.getItem("eloraCart") || "[]");

const icon = {
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20.8 8.9c0 5.5-8.8 10.1-8.8 10.1S3.2 14.4 3.2 8.9A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.6Z"/></svg>`,
  cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.5L20.5 8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-3.6 3.2-5.5 7-5.5s6.3 1.9 7 5.5"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg>`,
};

function save() {
  localStorage.setItem("eloraWishlist", JSON.stringify(wishlist));
  localStorage.setItem("eloraCart", JSON.stringify(cart));
  updateCounts();
}
function updateCounts() {
  const wc = document.querySelector("#wishCount"),
    cc = document.querySelector("#cartCount");
  if (wc) wc.textContent = wishlist.length;
  if (cc) cc.textContent = cart.reduce((s, x) => s + x.qty, 0);
}
function toggleWish(id) {
  wishlist = wishlist.includes(id)
    ? wishlist.filter((x) => x !== id)
    : [...wishlist, id];
  save();
  renderCurrent();
}
function addCart(id, size = "M", qty = 1) {
  const p = products.find((x) => x.id === id);
  const found = cart.find((x) => x.id === id && x.size === size);
  if (found) found.qty += qty;
  else {
    cart.push({ id, size, qty });
    const savedSelection = localStorage.getItem("eloraCartSelection");
    if (savedSelection !== null) {
      const selectedKeys = new Set(JSON.parse(savedSelection));
      selectedKeys.add(cartItemKey({ id, size }));
      localStorage.setItem(
        "eloraCartSelection",
        JSON.stringify([...selectedKeys]),
      );
    }
  }
  save();
  toast(`${p.name} added to cart`);
}
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
}
function productCard(p) {
  const active = wishlist.includes(p.id);
  return `<article class="product-card">
 <button class="wish-float ${active ? "active" : ""}" onclick="toggleWish(${p.id})" aria-label="Wishlist">${icon.heart}</button>
 <a href="product.html?id=${p.id}" class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
 <div class="product-info"><span class="product-meta">${p.sub}</span><a class="product-name" href="product.html?id=${p.id}">${p.name}</a><span class="product-price">Rp ${p.price.toLocaleString("id-ID")}</span></div>
 </article>`;
}
function header() {
  const path = location.pathname.split("/").pop() || "index.html";
  const active = (p) => (path === p ? "active" : "");
  return `<header class="navbar"><div class="container nav-inner">
 <button class="icon-btn mobile-toggle" onclick="toggleDrawer()" aria-label="Menu" aria-expanded="false">${icon.menu}</button>
 <a class="brand" href="index.html"><img class="logo" src="image/logo.png" alt="ELORA HOUSE"><span>ELORA HOUSE</span></a>
 <nav class="nav-links"><a class="${active("index.html")}" href="index.html">Home</a><a class="${active("about.html")}" href="about.html">About Us</a><a class="${active("catalogue.html")}" href="catalogue.html">Catalogue</a></nav>
 <div class="nav-actions"><a class="icon-btn" href="wishlist.html" aria-label="Wishlist">${icon.heart}<span class="badge-count" id="wishCount">0</span></a><a class="icon-btn" href="cart.html" aria-label="Cart">${icon.cart}<span class="badge-count" id="cartCount">0</span></a><a class="icon-btn" href="login.html" aria-label="Login">${icon.user}</a></div>
 </div></header>
 <div class="drawer" id="drawer"><a href="index.html">Home</a><a href="about.html">About Us</a><a href="catalogue.html">Catalogue</a><a href="wishlist.html">Wishlist</a><a href="cart.html">Cart</a><a href="login.html">Login</a></div>`;
}
function footer() {
  return `<footer class="footer"><div class="container"><div class="footer-grid">
 <div><div class="footer-brand">ELORA HOUSE</div><p style="margin-top:12px;max-width:300px">Made to Be You — Korean inspired fashion that feels simple, feminine and effortless.</p></div>
 <div><h4>Explore</h4><p><a href="index.html">Home</a></p><p><a href="about.html">About Us</a></p><p><a href="catalogue.html">Catalogue</a></p></div>
 <div><h4>Customer</h4><p><a href="wishlist.html">Wishlist</a></p><p><a href="cart.html">Cart</a></p><p><a href="login.html">Login</a></p></div>
 <div><h4>Follow</h4><p>Instagram</p><p>TikTok</p><p>hello@elorahouse.com</p></div>
 </div><div class="footer-bottom"><span>© 2026 ELORA HOUSE</span><span>Made to Be You ♡</span></div></div></footer>`;
}
function toggleDrawer() {
  const drawer = document.querySelector("#drawer");
  if (!drawer) return;
  const open = drawer.classList.toggle("open");
  document.body.style.overflow = open ? "hidden" : "";
  document.querySelector(".mobile-toggle")?.setAttribute("aria-expanded", String(open));
}
function renderShell() {
  document.querySelector("#site-header").innerHTML = header();
  document.querySelector("#site-footer").innerHTML = footer();
  updateCounts();
}
function renderCurrent() {
  if (location.pathname.endsWith("catalogue.html")) renderCatalogue();
  if (location.pathname.endsWith("wishlist.html")) renderWishlist();
  if (location.pathname.endsWith("cart.html")) renderCart();
  updateCounts();
}
function renderCatalogue(
  filter = currentCatalogueCategory,
  query = currentCatalogueQuery,
) {
  const grid = document.querySelector("#catalogueGrid");
  if (!grid) return;
  currentCatalogueCategory = filter;
  currentCatalogueQuery = query;
  let list = products.filter(
    (p) => filter === "All Products" || p.cat === filter,
  );
  if (query)
    list = list.filter((p) =>
      (p.name + " " + p.sub).toLowerCase().includes(query.toLowerCase()),
    );
  grid.innerHTML =
    list.map(productCard).join("") ||
    `<div class="empty" style="grid-column:1/-1"><h2>No pieces found</h2><p>Try another search or category.</p></div>`;
  document
    .querySelectorAll("[data-filter]")
    .forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
}
function renderWishlist() {
  const el = document.querySelector("#wishlistList");
  if (!el) return;
  const list = products.filter((p) => wishlist.includes(p.id));
  el.innerHTML = list.length
    ? list
        .map(
          (p) =>
            `<div class="item"><a class="item-img" href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}"></a><div class="item-info"><h3>${p.name}</h3><p>${p.sub} · Rp ${p.price.toLocaleString("id-ID")}</p><button class="text-btn" onclick="addCart(${p.id});">Move to cart</button></div><button class="text-btn" onclick="toggleWish(${p.id})">Remove</button></div>`,
        )
        .join("")
    : `<div class="empty"><h2>Your wishlist is quiet.</h2><p>Save pieces you love and come back anytime.</p><a class="btn" style="margin-top:22px" href="catalogue.html">Explore Catalogue</a></div>`;
}
function cartItemKey(item) {
  return `${item.id}:${item.size}`;
}
function getSelectedCartKeys() {
  const stored = localStorage.getItem("eloraCartSelection");
  const availableKeys = cart.map(cartItemKey);
  if (stored === null) return availableKeys;

  const savedKeys = JSON.parse(stored);
  const selectedKeys = [...new Set(savedKeys)].filter((key) =>
    availableKeys.includes(key),
  );
  if (selectedKeys.length !== savedKeys.length) {
    localStorage.setItem("eloraCartSelection", JSON.stringify(selectedKeys));
  }
  return selectedKeys;
}
function getSelectedCartItems() {
  const selectedKeys = new Set(getSelectedCartKeys());
  return cart.filter((item) => selectedKeys.has(cartItemKey(item)));
}
function setCartItemSelected(key, selected) {
  const keys = new Set(getSelectedCartKeys());
  if (selected) keys.add(key);
  else keys.delete(key);
  localStorage.setItem("eloraCartSelection", JSON.stringify([...keys]));
  renderCart();
}
function renderCart() {
  const el = document.querySelector("#cartItems");
  if (!el) return;
  const selectedKeys = new Set(getSelectedCartKeys());
  const items = cart.map((x, i) => ({
    ...x,
    p: products.find((p) => p.id === x.id),
    key: cartItemKey(x),
  }));
  const selectedItems = items.filter((item) => selectedKeys.has(item.key));
  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.p.price * item.qty,
    0,
  );
  el.innerHTML = items.length
    ? items
        .map(
          (x, i) =>
            `<div class="item cart-item ${selectedKeys.has(x.key) ? "selected" : ""}"><label class="cart-select"><input type="checkbox" data-cart-item="${x.key}" aria-label="Select ${x.p.name} for checkout" ${selectedKeys.has(x.key) ? "checked" : ""}><span class="visually-hidden">Checkout this item</span></label><div class="item-img"><img src="${x.p.img}" alt="${x.p.name}"></div><div class="item-info"><h3>${x.p.name}</h3><p>Size ${x.size} · ${x.p.color}</p><div class="quantity" style="margin-top:12px"><button onclick="changeQty(${i},-1)" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button onclick="changeQty(${i},1)" aria-label="Increase quantity">+</button></div></div><div class="item-price"><strong>Rp ${(x.p.price * x.qty).toLocaleString("id-ID")}</strong><br><button class="text-btn" onclick="removeCart(${i})">Remove</button></div></div>`,
        )
        .join("")
    : `<div class="empty"><h2>Your cart is empty.</h2><p>Find something that feels like you.</p><a class="btn" style="margin-top:22px" href="catalogue.html">Shop the collection</a></div>`;
  el.querySelectorAll("[data-cart-item]").forEach((checkbox) => {
    checkbox.addEventListener("change", () =>
      setCartItemSelected(checkbox.dataset.cartItem, checkbox.checked),
    );
  });
  const sub = document.querySelector("#subtotal");
  if (sub) sub.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
  const shipping = subtotal ? 25000 : 0;
  const shippingElement = document.querySelector("#cartShipping");
  if (shippingElement)
    shippingElement.textContent = `Rp ${shipping.toLocaleString("id-ID")}`;
  const total = document.querySelector("#total");
  if (total)
    total.textContent = `Rp ${(subtotal + shipping).toLocaleString("id-ID")}`;
  const selectedCount = document.querySelector("#selectedCount");
  if (selectedCount)
    selectedCount.textContent = `${selectedItems.length} item${selectedItems.length === 1 ? "" : "s"} selected for checkout`;
  const checkoutButton = document.querySelector("#checkoutButton");
  if (checkoutButton) checkoutButton.disabled = selectedItems.length === 0;
}
function formatRupiah(amount) {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}
function renderCheckoutSummary() {
  const list = document.querySelector("#checkoutItems");
  if (!list) return;

  const items = getSelectedCartItems()
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.id),
    }))
    .filter((item) => item.product);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );
  const shipping = Number(
    document.querySelector("#shippingMethod")?.value || 0,
  );

  list.innerHTML = items.length
    ? items
        .map(
          (item) => `
            <div class="checkout-item">
              <img src="${item.product.img}" alt="${item.product.name}" />
              <div class="checkout-item-info">
                <strong>${item.product.name}</strong>
                <span>Size ${item.size} · Qty ${item.qty}</span>
                <span>${formatRupiah(item.product.price)} each</span>
              </div>
              <strong class="checkout-item-total">
                ${formatRupiah(item.product.price * item.qty)}
              </strong>
            </div>`,
        )
        .join("")
    : `<p class="checkout-empty">No items selected. Return to your cart and choose items to checkout.</p>`;

  const subtotalElement = document.querySelector("#checkoutSubtotal");
  if (subtotalElement) subtotalElement.textContent = formatRupiah(subtotal);
  const shippingElement = document.querySelector("#checkoutShipping");
  if (shippingElement)
    shippingElement.textContent = formatRupiah(subtotal ? shipping : 0);
  const totalElement = document.querySelector("#checkoutTotal");
  if (totalElement)
    totalElement.textContent = formatRupiah(subtotal ? subtotal + shipping : 0);
  const qrisAmount = document.querySelector("#qrisAmount");
  if (qrisAmount)
    qrisAmount.textContent = formatRupiah(subtotal ? subtotal + shipping : 0);
  const submitButton = document.querySelector("#checkoutSubmit");
  if (submitButton) submitButton.disabled = items.length === 0;
}
function renderOrderProgressPage() {
  const root = document.querySelector("#orderProgressRoot");
  if (!root) return;

  const order = JSON.parse(localStorage.getItem("eloraLatestOrder") || "null");
  const requestedId = new URLSearchParams(location.search).get("id");
  if (!order || order.id !== requestedId) {
    root.innerHTML =
      "<div class='empty'><h2>Order not found</h2><p>Place an order first to view its progress.</p><a class='btn' style='margin-top:22px' href='catalogue.html'>Explore Catalogue</a></div>";
    return;
  }

  const isQris = order.paymentMethod === "qris";
  const paymentLabel = isQris ? "QRIS" : "Cash on Delivery (COD)";
  const paymentStatus = isQris
    ? "Confirmed"
    : "Pay when order is delivered";
  const trackingSteps = [
    ["complete", "Order placed", "Your order has been created"],
    [
      "complete",
      isQris ? "Payment confirmed" : "COD selected",
      isQris ? "Assumed valid for this demo" : "Payment due on delivery",
    ],
    ["current", "Preparing order", "Your order is being prepared"],
    ["", "Shipped", "Tracking information will be added when available"],
    ["", "Delivered", "Order complete"],
  ];

  root.innerHTML = `
    <div class="order-confirmation">
      <header class="order-confirmation-heading">
        <span class="eyebrow">Thank you</span>
        <h2>Order placed</h2>
        <p>Your order is now in the preparation stage.</p>
      </header>
      <div class="order-confirmation-grid">
        <section class="order-card order-details">
          <div class="order-id-row">
            <div>
              <span class="eyebrow">Order ID</span>
              <strong class="order-id">${escapeHtml(order.id)}</strong>
            </div>
            <span class="order-status placed">Order placed</span>
          </div>
          <div class="order-detail-row">
            <span>Payment method</span><strong>${paymentLabel}</strong>
          </div>
          <div class="order-detail-row">
            <span>Payment status</span><strong>${paymentStatus}</strong>
          </div>
          <div class="order-detail-row">
            <span>Shipping method</span><strong>${escapeHtml(order.shippingLabel)}</strong>
          </div>
          <div class="sum-row"><span>Items subtotal</span><span>${formatRupiah(order.subtotal)}</span></div>
          <div class="sum-row"><span>Shipping</span><span>${formatRupiah(order.shipping)}</span></div>
          <div class="sum-row sum-total"><strong>Total</strong><strong>${formatRupiah(order.total)}</strong></div>
          <p class="tracking-demo-note">
            ${
              isQris
                ? ""
                : ""
            }
          </p>
        </section>
        <section class="order-card order-tracking">
          <h3>Order progress</h3>
          <ol class="tracking-steps">
            ${trackingSteps
              .map(
                ([state, title, detail]) => `
                  <li class="${state}">
                    <span class="tracking-marker" aria-hidden="true"></span>
                    <div><strong>${title}</strong><small>${detail}</small></div>
                  </li>`,
              )
              .join("")}
          </ol>
        </section>
      </div>
      <a class="btn" href="index.html">Back to home</a>
    </div>`;
}
function changeQty(i, d) {
  cart[i].qty = Math.max(1, cart[i].qty + d);
  save();
  renderCart();
}
function removeCart(i) {
  cart.splice(i, 1);
  save();
  renderCart();
}
function init() {
  const h = document.querySelector("#site-header");
  if (h) renderShell();
  initHeroCarousel();
  renderOrderProgressPage();
  renderCheckoutSummary();
  document.querySelector("#checkoutButton")?.addEventListener("click", () => {
    if (!getSelectedCartItems().length) {
      toast("Select at least one item to checkout");
      return;
    }
    location.href = "checkout.html";
  });
  document.querySelectorAll("#drawer a").forEach((link) => {
    link.addEventListener("click", () => {
      const drawer = document.querySelector("#drawer");
      drawer?.classList.remove("open");
      document.body.style.overflow = "";
      document
        .querySelector(".mobile-toggle")
        ?.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const drawer = document.querySelector("#drawer");
    if (!drawer?.classList.contains("open")) return;
    drawer.classList.remove("open");
    document.body.style.overflow = "";
    document
      .querySelector(".mobile-toggle")
      ?.setAttribute("aria-expanded", "false");
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      const drawer = document.querySelector("#drawer");
      drawer?.classList.remove("open");
      document.body.style.overflow = "";
      document
        .querySelector(".mobile-toggle")
        ?.setAttribute("aria-expanded", "false");
    }
  });
  const catGrid = document.querySelector("#featuredGrid");
  if (catGrid)
    catGrid.innerHTML = products.slice(0, 4).map(productCard).join("");
  const best = document.querySelector("#bestSellerGrid");
  if (best) best.innerHTML = products.slice(0, 4).map(productCard).join("");
  const fresh = document.querySelector("#newArrivalGrid");
  if (fresh) fresh.innerHTML = products.slice(4, 8).map(productCard).join("");
  const sale = document.querySelector("#saleGrid");
  if (sale)
    sale.innerHTML = [products[49], products[4], products[6], products[3]]
      .map(productCard)
      .join("");
  const cgrid = document.querySelector("#catalogueGrid");
  if (cgrid) {
    const params = new URLSearchParams(location.search);
    const requestedCategory = params.get("cat") || "All Products";
    const validCategories = [
      "All Products",
      ...new Set(products.map((product) => product.cat)),
    ];
    const initialCategory = validCategories.includes(requestedCategory)
      ? requestedCategory
      : "All Products";
    renderCatalogue(initialCategory);
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) =>
        b.addEventListener("click", () => {
          renderCatalogue(
            b.dataset.filter,
            document.querySelector("#searchInput")?.value || "",
          );
        }),
      );
    document
      .querySelector("#searchInput")
      ?.addEventListener("input", (e) =>
        renderCatalogue(currentCatalogueCategory, e.target.value),
      );
  }
  renderCurrent();
  const detail = document.querySelector("#detailRoot");
  if (detail) {
    const id = Number(new URLSearchParams(location.search).get("id")) || 1;
    const p = products.find((x) => x.id === id) || products[0];
    const comparePrice = p.price + 65000;
    const stockLabel =
      p.stock <= 5
        ? `Only ${p.stock} left`
        : p.stock <= 15
          ? "Limited Stock"
          : "In Stock";
    const currentColor = p.color || "Ivory";
    const gallery = [
      p.img,
    ];
    detail.innerHTML = `<div class="detail-subnav"><a href="index.html">Home</a><span>›</span><a href="catalogue.html">Catalogue</a><span>›</span><span>${p.name}</span></div><div class="detail-grid"><div class="detail-gallery"><div class="detail-thumbs">${gallery.map((img, idx) => `<button class="detail-thumb ${idx === 0 ? "active" : ""}" data-gallery-index="${idx}"><img src="${img}" alt="${p.name} ${idx + 1}"></button>`).join("")}</div><div class="detail-gallery-main"><img src="${gallery[0]}" alt="${p.name}"></div></div><div class="detail-panel"><p class="eyebrow">${p.cat} · ${p.sub}</p><h1>${p.name}</h1><div class="detail-price-row"><span class="detail-compare">Rp ${comparePrice.toLocaleString("id-ID")}</span><span class="detail-price">Rp ${p.price.toLocaleString("id-ID")}</span><span class="discount-pill">-18%</span></div><p class="detail-summary">${p.desc} Designed for daily wear, campus, work, hangouts and special moments.</p><p class="detail-stock ${p.stock <= 5 ? "low" : ""}">${stockLabel}</p>
  <div class="detail-option"><div class="detail-option-head"><span>Size</span><button class="detail-size-guide" type="button">Size Guide</button></div><div class="detail-option-list" id="sizes">${p.sizes.map((s, i) => `<button class="detail-option-chip ${i === 1 ? "active" : ""}" data-size="${s}">${s}</button>`).join("")}</div></div><div class="detail-action-row"><div class="detail-qty"><button type="button" onclick="detailQty(-1)" aria-label="Decrease quantity">−</button><span id="detailQty">1</span><button type="button" onclick="detailQty(1)" aria-label="Increase quantity">+</button></div><button class="btn detail-btn" type="button" onclick="detailAdd(${p.id})">Add to Cart</button><button class="detail-wish ${wishlist.includes(p.id) ? "saved" : ""}" type="button" onclick="toggleWish(${p.id});this.classList.toggle('saved',wishlist.includes(${p.id}))">${wishlist.includes(p.id) ? "♥" : "♡"}</button></div><div class="detail-specs"><div class="detail-specs-item"><p>Material</p><strong>${p.material}</strong></div><div class="detail-specs-item"><p>Fit</p><strong>Regular fit</strong></div><div class="detail-specs-item"><p>SKU</p><strong>EL${p.id.toString().padStart(4, "0")}</strong></div><div class="detail-specs-item"><p>Made In</p><strong>Indonesia</strong></div></div><div class="detail-ship"><span>🚚 Free shipping over Rp 500.000</span><span>↩ 7-day easy returns</span></div></div></div>`;
    const galleryMain = document.querySelector(".detail-gallery-main img");
    document.querySelectorAll(".detail-thumb").forEach((thumb) => {
      thumb.onclick = () => {
        document
          .querySelectorAll(".detail-thumb")
          .forEach((b) => b.classList.toggle("active", b === thumb));
        if (galleryMain) galleryMain.src = thumb.querySelector("img").src;
      };
    });
    document
      .querySelectorAll(".detail-option-chip[data-color]")
      .forEach((btn) => {
        btn.onclick = () => {
          document
            .querySelectorAll(".detail-option-chip[data-color]")
            .forEach((x) => x.classList.remove("active"));
          btn.classList.add("active");
          document
            .querySelector(".detail-option-head span:last-child")
            ?.replaceChildren(document.createTextNode(btn.dataset.color));
        };
      });
    document.querySelectorAll("#sizes .detail-option-chip").forEach((b) => {
      b.onclick = () => {
        document
          .querySelectorAll("#sizes .detail-option-chip")
          .forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      };
    });
    document
      .querySelector(".detail-size-guide")
      ?.addEventListener("click", () => {
        document
          .querySelector(".table-wrap")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    const detailTable = `<div class="table-wrap"><table class="size-table"><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Length</th><th>Shoulder</th></tr><tr><td>S</td><td>84 cm</td><td>68 cm</td><td>52 cm</td><td>35 cm</td></tr><tr><td>M</td><td>88 cm</td><td>72 cm</td><td>53 cm</td><td>36 cm</td></tr><tr><td>L</td><td>92 cm</td><td>76 cm</td><td>54 cm</td><td>37 cm</td></tr></table></div>`;
    const guideWrap = document.createElement("div");
    guideWrap.className = "detail-guide";
    guideWrap.innerHTML = `<div class="detail-guide-head"><strong>Size guide</strong></div>${detailTable}`;
    document.querySelector(".detail-panel")?.appendChild(guideWrap);
  }
  document.querySelector("#loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem(
      "eloraUser",
      document.querySelector("#loginName").value || "Guest",
    );
    toast("Login Successful");
    setTimeout(() => (location.href = "index.html"), 600);
  });
  const paymentMethod = document.querySelector("#paymentMethod");
  const qrisPayment = document.querySelector("#qrisPayment");
  const shippingMethod = document.querySelector("#shippingMethod");
  const checkoutForm = document.querySelector("#checkoutForm");
  const checkoutSubmit = document.querySelector("#checkoutSubmit");
  const updatePaymentMethod = () => {
    if (qrisPayment)
      qrisPayment.hidden = paymentMethod?.value !== "qris";
    if (checkoutSubmit) {
      checkoutSubmit.textContent =
        paymentMethod?.value === "qris"
          ? "I've Paid — Place Order"
          : "Place Order";
    }
  };
  paymentMethod?.addEventListener("change", updatePaymentMethod);
  updatePaymentMethod();
  shippingMethod?.addEventListener("change", () => {
    renderCheckoutSummary();
  });
  checkoutForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedKeys = new Set(getSelectedCartKeys());
    const items = getSelectedCartItems()
      .map((item) => ({
        id: item.id,
        size: item.size,
        qty: item.qty,
        product: products.find((product) => product.id === item.id),
      }))
      .filter((item) => item.product);
    if (!items.length) {
      toast("Select at least one item in your cart");
      return;
    }

    const subtotal = items.reduce(
      (sum, item) => sum + item.product.price * item.qty,
      0,
    );
    const shipping = Number(shippingMethod?.value || 0);
    const order = {
      id: `EL-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`,
      items: items.map(({ id, size, qty }) => ({ id, size, qty })),
      subtotal,
      shipping,
      total: subtotal + shipping,
      paymentMethod: paymentMethod?.value || "qris",
      shippingLabel:
        shippingMethod?.selectedOptions[0]?.textContent.trim() ||
        "Standard Shipping",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("eloraLatestOrder", JSON.stringify(order));
    cart = cart.filter((item) => !selectedKeys.has(cartItemKey(item)));
    localStorage.removeItem("eloraCartSelection");
    save();
    location.href = `order-progress.html?id=${encodeURIComponent(order.id)}`;
  });
}
function detailQty(d) {
  const el = document.querySelector("#detailQty");
  el.textContent = Math.max(1, Number(el.textContent) + d);
}
function detailAdd(id) {
  const size = document.querySelector("#sizes .active")?.dataset.size || "M";
  addCart(id, size, Number(document.querySelector("#detailQty").textContent));
}
function initHeroCarousel() {
  const carousel = document.querySelector(".hero-carousel");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
  const dots = Array.from(carousel.querySelectorAll(".hero-dot"));
  const previous = carousel.querySelector(".hero-prev");
  const next = carousel.querySelector(".hero-next");
  let current = 0;
  let timer;
  let touchStart = 0;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
      slide.setAttribute("aria-hidden", String(i !== current));
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-selected", String(i === current));
    });
  };

  const stopAutoplay = () => {
    if (timer) window.clearInterval(timer);
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = window.setInterval(() => showSlide(current + 1), 5000);
    }
  };

  previous?.addEventListener("click", () => {
    showSlide(current - 1);
    startAutoplay();
  });
  next?.addEventListener("click", () => {
    showSlide(current + 1);
    startAutoplay();
  });
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slideTo));
      startAutoplay();
    });
  });
  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);
  carousel.addEventListener("touchstart", (event) => {
    touchStart = event.changedTouches[0].clientX;
  }, { passive: true });
  carousel.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 45) showSlide(current + (distance < 0 ? 1 : -1));
    startAutoplay();
  }, { passive: true });

  showSlide(0);
  startAutoplay();
}
document.addEventListener("DOMContentLoaded", init);
