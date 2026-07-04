const express = require("express");
const db = require("../database");

const router = express.Router();

// ---------- GET all products (supports ?search= & ?category=) ----------
router.get("/", (req, res) => {
  const { search, category } = req.query;
  const data = db.load();
  let results = data.products;

  if (search) {
    const term = search.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
    );
  }

  if (category && category !== "All") {
    results = results.filter((p) => p.category === category);
  }

  const categories = [...new Set(data.products.map((p) => p.category))];

  res.json({ products: results, categories });
});

// ---------- GET single product ----------
router.get("/:id", (req, res) => {
  const data = db.load();
  const product = data.products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found." });
  res.json({ product });
});

module.exports = router;
