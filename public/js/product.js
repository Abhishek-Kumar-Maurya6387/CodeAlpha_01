const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

async function loadProduct() {
  const wrap = document.getElementById("product-detail");
  if (!productId) {
    wrap.innerHTML = `<p class="alert alert-error">No product specified.</p>`;
    return;
  }

  try {
    const { product } = await apiRequest(`/products/${productId}`);
    renderProduct(product);
  } catch (err) {
    wrap.innerHTML = `<p class="alert alert-error">${err.message}</p>`;
  }
}

function renderProduct(p) {
  const wrap = document.getElementById("product-detail");
  wrap.innerHTML = `
    <div class="product-detail">
      <div class="image-wrap">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="info">
        <span class="category-tag">${p.category}</span>
        <h1>${p.name}</h1>
        <p class="text-muted">${p.description}</p>
        <div class="price-lg">${formatPrice(p.price)}</div>
        <p class="stock-note">${p.stock > 0 ? p.stock + " units in stock" : "Currently out of stock"}</p>

        <div class="qty-selector">
          <button type="button" id="qty-minus">−</button>
          <input type="number" id="qty-input" value="1" min="1" max="${p.stock}" />
          <button type="button" id="qty-plus">+</button>
        </div>

        <button class="btn btn-primary btn-block" id="add-to-cart" ${p.stock === 0 ? "disabled" : ""}>
          ${p.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
        <a href="index.html" class="btn btn-outline btn-block mt-24">← Continue Shopping</a>
      </div>
    </div>
  `;

  document.getElementById("qty-minus").addEventListener("click", () => {
    const input = document.getElementById("qty-input");
    input.value = Math.max(1, Number(input.value) - 1);
  });
  document.getElementById("qty-plus").addEventListener("click", () => {
    const input = document.getElementById("qty-input");
    input.value = Math.min(p.stock, Number(input.value) + 1);
  });

  document.getElementById("add-to-cart").addEventListener("click", async () => {
    if (!requireLogin()) return;
    const qty = Number(document.getElementById("qty-input").value);
    const alertBox = document.getElementById("alert-box");
    try {
      await apiRequest("/cart", {
        method: "POST",
        auth: true,
        body: { productId: p.id, quantity: qty },
      });
      alertBox.innerHTML = `<div class="alert alert-success">Added ${qty} × "${p.name}" to your cart.</div>`;
      updateCartBadge();
    } catch (err) {
      alertBox.innerHTML = `<div class="alert alert-error">${err.message}</div>`;
    }
  });
}

document.getElementById("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const term = document.getElementById("search-input").value.trim();
  window.location.href = `index.html`;
});

initHeader();
loadProduct();
