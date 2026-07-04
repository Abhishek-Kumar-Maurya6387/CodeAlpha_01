const express = require("express");
const db = require("../database");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

function buildCartResponse(data, userId) {
  const items = data.cartItems
    .filter((c) => c.userId === userId)
    .map((c) => {
      const product = data.products.find((p) => p.id === c.productId);
      return {
        cartItemId: c.id,
        quantity: c.quantity,
        product,
        subtotal: product ? product.price * c.quantity : 0,
      };
    })
    .filter((i) => i.product); // drop orphaned items

  const total = items.reduce((sum, i) => sum + i.subtotal, 0);
  return { items, total };
}

// ---------- GET cart ----------
router.get("/", (req, res) => {
  const data = db.load();
  res.json(buildCartResponse(data, req.user.id));
});

// ---------- ADD to cart ----------
router.post("/", (req, res) => {
  const { productId, quantity } = req.body;
  const qty = Number(quantity) || 1;

  const data = db.load();
  const product = data.products.find((p) => p.id === Number(productId));
  if (!product) return res.status(404).json({ error: "Product not found." });

  if (product.stock < qty) {
    return res.status(400).json({ error: "Not enough stock available." });
  }

  const existing = data.cartItems.find(
    (c) => c.userId === req.user.id && c.productId === product.id
  );

  if (existing) {
    existing.quantity += qty;
  } else {
    const id = db.nextId(data, "cartItems");
    data.cartItems.push({ id, userId: req.user.id, productId: product.id, quantity: qty });
  }

  db.save(data);
  res.status(201).json(buildCartResponse(data, req.user.id));
});

// ---------- UPDATE quantity ----------
router.put("/:cartItemId", (req, res) => {
  const { quantity } = req.body;
  const qty = Number(quantity);

  const data = db.load();
  const item = data.cartItems.find(
    (c) => c.id === Number(req.params.cartItemId) && c.userId === req.user.id
  );
  if (!item) return res.status(404).json({ error: "Cart item not found." });

  if (qty <= 0) {
    data.cartItems = data.cartItems.filter((c) => c.id !== item.id);
  } else {
    item.quantity = qty;
  }

  db.save(data);
  res.json(buildCartResponse(data, req.user.id));
});

// ---------- REMOVE item ----------
router.delete("/:cartItemId", (req, res) => {
  const data = db.load();
  data.cartItems = data.cartItems.filter(
    (c) => !(c.id === Number(req.params.cartItemId) && c.userId === req.user.id)
  );
  db.save(data);
  res.json(buildCartResponse(data, req.user.id));
});

module.exports = router;
