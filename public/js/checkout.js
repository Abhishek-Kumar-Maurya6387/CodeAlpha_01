async function loadSummary() {
  if (!requireLogin()) return;
  const summary = document.getElementById("order-summary");

  try {
    const data = await apiRequest("/cart", { auth: true });

    if (data.items.length === 0) {
      summary.innerHTML = `<p class="text-muted">Your cart is empty. <a href="index.html">Go shopping</a>.</p>`;
      document.querySelector("#checkout-form button").disabled = true;
      return;
    }

    summary.innerHTML =
      data.items
        .map(
          (item) => `
        <div class="order-line">
          <span>${item.product.name} × ${item.quantity}</span>
          <span>${formatPrice(item.subtotal)}</span>
        </div>`
        )
        .join("") +
      `<div class="cart-summary" style="font-size:16px; padding-top:12px;">
         <span>Total</span><span>${formatPrice(data.total)}</span>
       </div>`;
  } catch (err) {
    summary.innerHTML = `<p class="alert alert-error">${err.message}</p>`;
  }
}

document.getElementById("checkout-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const alertBox = document.getElementById("alert-box");
  const submitBtn = e.target.querySelector("button[type=submit]");
  submitBtn.disabled = true;
  submitBtn.textContent = "Placing order...";

  const body = {
    fullName: document.getElementById("fullName").value.trim(),
    address: document.getElementById("address").value.trim(),
    city: document.getElementById("city").value.trim(),
    postalCode: document.getElementById("postalCode").value.trim(),
    phone: document.getElementById("phone").value.trim(),
  };

  try {
    const data = await apiRequest("/orders", { method: "POST", auth: true, body });
    window.location.href = `order-confirmation.html?id=${data.order.id}`;
  } catch (err) {
    alertBox.innerHTML = `<div class="alert alert-error">${err.message}</div>`;
    submitBtn.disabled = false;
    submitBtn.textContent = "Place Order";
  }
});

initHeader();
loadSummary();
