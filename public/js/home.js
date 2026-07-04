let activeCategory = "All";
let activeSearch = "";

async function loadProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = `<p class="loading">Loading products...</p>`;

  const params = new URLSearchParams();
  if (activeSearch) params.set("search", activeSearch);
  if (activeCategory && activeCategory !== "All") params.set("category", activeCategory);

  try {
    const data = await apiRequest(`/products?${params.toString()}`);
    renderFilters(data.categories);
    renderGrid(data.products);
  } catch (err) {
    grid.innerHTML = `<p class="alert alert-error">${err.message}</p>`;
  }
}

function renderFilters(categories) {
  const filters = document.getElementById("filters");
  const all = ["All", ...categories];
  filters.innerHTML = all
    .map(
      (cat) => `
      <button class="filter-chip ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">
        ${cat}
      </button>`
    )
    .join("");

  filters.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      loadProducts();
    });
  });
}

function renderGrid(products) {
  const grid = document.getElementById("product-grid");

  if (products.length === 0) {
    grid.innerHTML = `<div class="empty-state"><h2>No products found</h2><p>Try a different search or category.</p></div>`;
    return;
  }

  grid.innerHTML = products
    .map(
      (p) => `
      <div class="product-card">
        <a href="product.html?id=${p.id}" class="thumb">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </a>
        <div class="body">
          <span class="category-tag">${p.category}</span>
          <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
          <div class="price">${formatPrice(p.price)}</div>
          <div class="stock-note">${p.stock > 0 ? p.stock + " in stock" : "Out of stock"}</div>
          <div class="actions">
            <a href="product.html?id=${p.id}" class="btn btn-outline btn-block">View</a>
          </div>
        </div>
      </div>`
    )
    .join("");
}

document.getElementById("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  activeSearch = document.getElementById("search-input").value.trim();
  loadProducts();
});

initHeader();
loadProducts();
