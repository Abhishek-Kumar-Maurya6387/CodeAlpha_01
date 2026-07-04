async function loadOrders() {
  if (!requireLogin()) return;
  const wrap = document.getElementById("orders-wrap");

  try {
    const { orders } = await apiRequest("/orders", { auth: true });

    if (orders.length === 0) {
      wrap.innerHTML = `
        <div class="empty-state">
          <h2>No orders yet</h2>
          <p>When you place an order, it will show up here.</p>
          <a href="index.html" class="btn btn-primary mt-24">Start Shopping</a>
        </div>`;
      return;
    }

    wrap.innerHTML = orders
      .map(
        (o) => `
        <div class="order-card">
          <div class="order-head">
            <div>
              <strong>Order #${o.id}</strong>
              <div class="text-muted" style="font-size:12.5px;">
                ${new Date(o.createdAt).toLocaleString()}
              </div>
            </div>
            <span class="status-pill">${o.status}</span>
          </div>
          ${o.items
            .map(
              (i) => `
              <div class="order-line">
                <span>${i.productName} × ${i.quantity}</span>
                <span>${formatPrice(i.priceAtPurchase * i.quantity)}</span>
              </div>`
            )
            .join("")}
          <div class="order-line" style="font-weight:700; color:var(--color-text); margin-top:8px;">
            <span>Total</span><span>${formatPrice(o.total)}</span>
          </div>
        </div>`
      )
      .join("");
  } catch (err) {
    wrap.innerHTML = `<p class="alert alert-error">${err.message}</p>`;
  }
}

initHeader();
loadOrders();
