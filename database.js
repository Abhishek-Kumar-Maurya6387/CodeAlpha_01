/**
 * database.js
 * ---------------------------------------------------------
 * Lightweight, dependency-free JSON file database.
 * Good enough for a learning / internship project and easy
 * to read/understand. Swap this out for MongoDB/MySQL/Postgres
 * in a real production app.
 * ---------------------------------------------------------
 */

const fs = require("fs");
const path = require("path");

const DB_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DB_DIR, "db.json");

// Make sure the data folder + file exist
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });

function defaultData() {
  return {
    users: [],
    products: [],
    cartItems: [],
    orders: [],
    orderItems: [],
    counters: { users: 0, products: 0, cartItems: 0, orders: 0, orderItems: 0 },
  };
}

function load() {
  if (!fs.existsSync(DB_FILE)) {
    save(defaultData());
  }
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(raw);
}

function save(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function nextId(data, table) {
  data.counters[table] = (data.counters[table] || 0) + 1;
  return data.counters[table];
}

module.exports = { load, save, nextId, DB_FILE };
