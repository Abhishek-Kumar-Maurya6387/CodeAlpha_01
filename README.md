# ShopEase — Simple E-commerce Store

A full-stack e-commerce web application built for the **CodeAlpha Full Stack Development Internship — Task 1**.

## Features

- **Product listings** with search and category filters
- **Product details page** for each item
- **Shopping cart** (add, update quantity, remove items) — tied to your account
- **User registration & login** with hashed passwords and JWT authentication
- **Order processing / checkout** with shipping details, stock validation, and stock deduction
- **Order history** page to view all past orders
- Clean, professional, responsive UI (plain HTML/CSS/JS — no frontend framework required)

## Tech Stack

- **Frontend:** HTML5, CSS3, vanilla JavaScript (fetch API)
- **Backend:** Node.js, Express.js
- **Database:** A lightweight file-based JSON store (`data/db.json`) managed through `database.js` — no external database server required, so the project runs anywhere with zero setup. (Swappable for MongoDB/MySQL/PostgreSQL in production.)
- **Auth:** bcryptjs for password hashing, JSON Web Tokens (JWT) for sessions

## Project Structure

```
CodeAlpha_Ecommerce_Store/
├── server.js              # Express app entry point
├── database.js            # Simple JSON file database layer
├── seed.js                # Populates sample products
├── middleware/
│   └── auth.js            # JWT auth middleware
├── routes/
│   ├── auth.js             # /api/auth  (register, login)
│   ├── products.js         # /api/products
│   ├── cart.js              # /api/cart
│   └── orders.js            # /api/orders
├── public/                  # Frontend (served statically by Express)
│   ├── index.html            # Home / product listing
│   ├── product.html          # Product details
│   ├── cart.html              # Shopping cart
│   ├── checkout.html          # Checkout / shipping form
│   ├── order-confirmation.html
│   ├── orders.html             # Order history
│   ├── login.html
│   ├── register.html
│   ├── css/style.css
│   └── js/                     # Page-specific frontend logic
└── data/db.json               # Auto-created JSON "database"
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and set your own JWT secret:
```bash
cp .env.example .env
```

### 3. Seed sample products
```bash
node seed.js
```

### 4. Run the server
```bash
npm start
```
The app will be available at **http://localhost:3000**

## API Overview

| Method | Endpoint                | Auth required | Description                        |
|--------|--------------------------|---------------|-------------------------------------|
| POST   | /api/auth/register       | No            | Create a new account                |
| POST   | /api/auth/login          | No            | Log in and receive a JWT            |
| GET    | /api/products             | No            | List products (supports `?search=` & `?category=`) |
| GET    | /api/products/:id         | No            | Get a single product                |
| GET    | /api/cart                  | Yes           | View current user's cart            |
| POST   | /api/cart                  | Yes           | Add item to cart                    |
| PUT    | /api/cart/:cartItemId       | Yes           | Update item quantity                |
| DELETE | /api/cart/:cartItemId       | Yes           | Remove item from cart               |
| POST   | /api/orders                  | Yes           | Place an order (checkout)           |
| GET    | /api/orders                  | Yes           | List current user's orders          |
| GET    | /api/orders/:id                | Yes           | Get a single order                  |

## Notes for Submission

- Repository name should follow the CodeAlpha convention: `CodeAlpha_ECommerceStore`
- Record a short video walking through: browsing products → registering/login → adding to cart → checking out → viewing order history
- Push this project (excluding `node_modules` and `data/db.json`, already handled by `.gitignore`) to GitHub

---
Built as part of the CodeAlpha Full Stack Development Internship.
