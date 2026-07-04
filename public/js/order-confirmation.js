const orderId = new URLSearchParams(window.location.search).get("id");

async function loadOrder() {
  if (!requireLogin()) return;
  const wrap = document.getElementById("confirmation-wrap");

  if (!orderId) {
    wrap.innerHTML = `<p class="alert alert-error">No order specified.</p>`;
    return;
  }

  try {
    const { order } = await apiRequest(`/orders/${orderId}`, { auth: true });

    const items = order.items
      .map(
        (i) => `
        <div class="order-line">
          <span>${i.productName} × ${i.quantity}</span>
          <span>${formatPrice(i.priceAtPurchase * i.quantity)}</span>
        </div>`
      )
      .join("");

    wrap.innerHTML = `
      <div class="center">
        <h1 style="color:var(--color-success); margin-bottom:4px;">✓ Order Placed!</h1>
        <p class="text-muted">Thank you, ${order.shipping.fullName}. Your order #${order.id} has been received.</p>
      </div>
      <hr style="border:none; border-top:1px solid var(--color-border); margin:20px 0;" />
      <h3>Order Summary</h3>
      ${items}
      <div class="cart-summary" style="font-size:16px;">
        <span>Total</span><span>${formatPrice(order.total)}</span>
      </div>
      <h3 class="mt-24">Shipping To</h3>
      <p class="text-muted">
        ${order.shipping.address}, ${order.shipping.city} ${order.shipping.postalCode}<br/>
        Phone: ${order.shipping.phone}
      </p>
      <a href="index.html" class="btn btn-primary btn-block mt-24">Continue Shopping</a>
      <a href="orders.html" class="btn btn-outline btn-block mt-24">View All Orders</a>
    `;
    updateCartBadge();
  } catch (err) {
    wrap.innerHTML = `<p class="alert alert-error">${err.message}</p>`;
  }
}

initHeader();
loadOrder();
