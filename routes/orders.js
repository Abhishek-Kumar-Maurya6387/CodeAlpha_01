const express = require("express");
const db = require("../database");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

// ---------- PLACE an order (checkout) from the current cart ----------
router.post("/", (req, res) => {
  const { fullName, address, city, postalCode, phone } = req.body;

  if (!fullName || !address || !city || !postalCode || !phone) {
    return res.status(400).json({ error: "Please fill in all shipping details." });
  }

  const data = db.load();
  const cartItems = data.cartItems.filter((c) => c.userId === req.user.id);

  if (cartItems.length === 0) {
    return res.status(400).json({ error: "Your cart is empty." });
  }

  // Validate stock & compute total
  let total = 0;
  for (const item of cartItems) {
    const product = data.products.find((p) => p.id === item.productId);
    if (!product) return res.status(400).json({ error: "A product in your cart no longer exists." });
    if (product.stock < item.quantity) {
      return res.status(400).json({ error: `Not enough stock for "${product.name}".` });
    }
    total += product.price * item.quantity;
  }

  // Create order
  const orderId = db.nextId(data, "orders");
  const order = {
    id: orderId,
    userId: req.user.id,
    total,
    status: "Processing",
    shipping: { fullName, address, city, postalCode, phone },
    createdAt: new Date().toISOString(),
  };
  data.orders.push(order);

  // Create order items + decrement stock
  for (const item of cartItems) {
    const product = data.products.find((p) => p.id === item.productId);
    const orderItemId = db.nextId(data, "orderItems");
    data.orderItems.push({
      id: orderItemId,
      orderId,
      productId: product.id,
      productName: product.name,
      priceAtPurchase: product.price,
      quantity: item.quantity,
    });
    product.stock -= item.quantity;
  }

  // Clear the cart
  data.cartItems = data.cartItems.filter((c) => c.userId !== req.user.id);

  db.save(data);

  res.status(201).json({ message: "Order placed successfully!", order });
});

// ---------- GET all orders for the logged-in user ----------
router.get("/", (req, res) => {
  const data = db.load();
  const orders = data.orders
    .filter((o) => o.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map((o) => ({
      ...o,
      items: data.orderItems.filter((oi) => oi.orderId === o.id),
    }));
  res.json({ orders });
});

// ---------- GET single order ----------
router.get("/:id", (req, res) => {
  const data = db.load();
  const order = data.orders.find(
    (o) => o.id === Number(req.params.id) && o.userId === req.user.id
  );
  if (!order) return res.status(404).json({ error: "Order not found." });
  const items = data.orderItems.filter((oi) => oi.orderId === order.id);
  res.json({ order: { ...order, items } });
});

module.exports = router;
