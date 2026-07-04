async function loadCart() {
  const wrap = document.getElementById("cart-wrap");

  if (!requireLogin()) return;

  try {
    const data = await apiRequest("/cart", { auth: true });
    renderCart(data);
  } catch (err) {
    wrap.innerHTML = `<p class="alert alert-error">${err.message}</p>`;
  }
}

function renderCart(data) {
  const wrap = document.getElementById("cart-wrap");

  if (data.items.length === 0) {
    wrap.innerHTML = `
      <div class="empty-state">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <a href="index.html" class="btn btn-primary mt-24">Browse Products</a>
      </div>`;
    return;
  }

  const rows = data.items
    .map(
      (item) => `
      <div class="cart-item" data-cart-item-id="${item.cartItemId}">
        <img src="${item.product.image}" alt="${item.product.name}" />
        <div>
          <div class="name">${item.product.name}</div>
          <div class="unit-price">${formatPrice(item.product.price)} each</div>
        </div>
        <div class="qty-selector">
          <button type="button" class="qty-minus">−</button>
          <input type="number" class="qty-input" value="${item.quantity}" min="1" />
          <button type="button" class="qty-plus">+</button>
        </div>
        <div><strong>${formatPrice(item.subtotal)}</strong></div>
        <button class="btn btn-danger remove-btn">Remove</button>
      </div>`
    )
    .join("");

  wrap.innerHTML = `
    ${rows}
    <div class="cart-summary">
      <span>Total</span>
      <span>${formatPrice(data.total)}</span>
    </div>
    <a href="checkout.html" class="btn btn-primary btn-block mt-24">Proceed to Checkout</a>
  `;

  // Quantity + / -
  wrap.querySelectorAll(".cart-item").forEach((row) => {
    const cartItemId = row.dataset.cartItemId;
    const input = row.querySelector(".qty-input");

    row.querySelector(".qty-minus").addEventListener("click", () => {
      input.value = Math.max(1, Number(input.value) - 1);
      updateQuantity(cartItemId, Number(input.value));
    });
    row.querySelector(".qty-plus").addEventListener("click", () => {
      input.value = Number(input.value) + 1;
      updateQuantity(cartItemId, Number(input.value));
    });
    input.addEventListener("change", () => {
      updateQuantity(cartItemId, Number(input.value));
    });
    row.querySelector(".remove-btn").addEventListener("click", () => {
      removeItem(cartItemId);
    });
  });
}

async function updateQuantity(cartItemId, quantity) {
  try {
    const data = await apiRequest(`/cart/${cartItemId}`, {
      method: "PUT",
      auth: true,
      body: { quantity },
    });
    renderCart(data);
    updateCartBadge();
  } catch (err) {
    document.getElementById("alert-box").innerHTML = `<div class="alert alert-error">${err.message}</div>`;
  }
}

async function removeItem(cartItemId) {
  try {
    const data = await apiRequest(`/cart/${cartItemId}`, { method: "DELETE", auth: true });
    renderCart(data);
    updateCartBadge();
  } catch (err) {
    document.getElementById("alert-box").innerHTML = `<div class="alert alert-error">${err.message}</div>`;
  }
}

initHeader();
loadCart();
