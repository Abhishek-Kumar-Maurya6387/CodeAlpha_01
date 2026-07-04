/**
 * api.js — shared helpers used across all pages
 */
const API_BASE = "/api";

function getToken() {
  return localStorage.getItem("shopease_token");
}

function getUser() {
  const raw = localStorage.getItem("shopease_user");
  return raw ? JSON.parse(raw) : null;
}

function setSession(token, user) {
  localStorage.setItem("shopease_token", token);
  localStorage.setItem("shopease_user", JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem("shopease_token");
  localStorage.removeItem("shopease_user");
}

async function apiRequest(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }
  return data;
}

function formatPrice(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

/* ---------- Shared header logic (nav links, cart badge) ---------- */
async function initHeader() {
  const authArea = document.getElementById("auth-area");
  const user = getUser();

  if (user) {
    authArea.innerHTML = `
      <a href="orders.html">My Orders</a>
      <span class="text-muted">Hi, ${user.name.split(" ")[0]}</span>
      <a href="#" id="logout-link">Logout</a>
    `;
    document.getElementById("logout-link").addEventListener("click", (e) => {
      e.preventDefault();
      clearSession();
      window.location.href = "index.html";
    });
    updateCartBadge();
  } else {
    authArea.innerHTML = `
      <a href="login.html">Login</a>
      <a href="register.html">Register</a>
    `;
  }
}

async function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;
  if (!getToken()) {
    badge.style.display = "none";
    return;
  }
  try {
    const data = await apiRequest("/cart", { auth: true });
    const count = data.items.reduce((sum, i) => sum + i.quantity, 0);
    if (count > 0) {
      badge.textContent = count;
      badge.style.display = "flex";
    } else {
      badge.style.display = "none";
    }
  } catch {
    badge.style.display = "none";
  }
}

function requireLogin(redirectMsg) {
  if (!getToken()) {
    window.location.href = `login.html?next=${encodeURIComponent(
      window.location.pathname.split("/").pop()
    )}`;
    return false;
  }
  return true;
}
