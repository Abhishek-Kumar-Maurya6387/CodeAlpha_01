/**
 * seed.js
 * Run with: node seed.js
 * Populates the store with sample products so the site isn't empty.
 */
const db = require("./database");

const sampleProducts = [
  {
    name: "Classic Leather Backpack",
    description:
      "A durable, water-resistant leather backpack with padded laptop compartment. Perfect for work, travel, or college.",
    price: 2499,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    stock: 25,
  },
  {
    name: "Wireless Over-Ear Headphones",
    description:
      "Noise-cancelling wireless headphones with 30-hour battery life and rich, balanced sound.",
    price: 3299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    stock: 40,
  },
  {
    name: "Minimalist Analog Watch",
    description:
      "Slim stainless-steel watch with a genuine leather strap. A timeless everyday accessory.",
    price: 1899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    stock: 30,
  },
  {
    name: "Ceramic Pour-Over Coffee Set",
    description:
      "Hand-glazed ceramic dripper and mug set for a smooth, café-quality pour-over at home.",
    price: 1299,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
    stock: 18,
  },
  {
    name: "Running Shoes - AeroFlex",
    description:
      "Lightweight breathable mesh running shoes with responsive cushioning for daily training.",
    price: 2799,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    stock: 35,
  },
  {
    name: "Smart Fitness Band",
    description:
      "Track steps, heart rate, and sleep with a 10-day battery life and bright AMOLED display.",
    price: 1799,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1575311373937-15e1c34c4f38?w=600",
    stock: 50,
  },
  {
    name: "Cotton Casual Shirt",
    description:
      "Breathable 100% cotton shirt with a relaxed regular fit, available for everyday wear.",
    price: 999,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    stock: 60,
  },
  {
    name: "Portable Bluetooth Speaker",
    description:
      "Compact speaker with deep bass, IPX6 water resistance, and 12-hour playtime.",
    price: 1599,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    stock: 45,
  },
];

const data = db.load();

if (data.products.length === 0) {
  sampleProducts.forEach((p) => {
    const id = db.nextId(data, "products");
    data.products.push({ id, ...p, createdAt: new Date().toISOString() });
  });
  db.save(data);
  console.log(`Seeded ${sampleProducts.length} products successfully.`);
} else {
  console.log("Products already exist. Skipping seed (delete data/db.json to reset).");
}
