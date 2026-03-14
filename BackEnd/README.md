# Anhaar Restaurant – Backend

Node.js + Express + MongoDB API for the POS and restaurant features.

## Setup

1. Copy `.env.example` to `.env` and set:
   - `MONGODB_URI` (default: `mongodb://localhost:27017/anhaar-restaurant`)
   - `JWT_SECRET` (use a strong secret in production)
   - `PORT` (default: 5000)

2. Install and run:
   ```bash
   npm install
   npm run seed   # optional: creates admin@anhaar.com / admin123 and sample menu
   npm start
   ```

3. API base: `http://localhost:5000/api`
   - Auth: `POST /auth/login`, `POST /auth/register`, `GET /auth/me`
   - Menu: `GET /menu/categories`, `GET /menu/items?category=&search=`
   - Orders: `POST /orders`, `GET /orders`, `PATCH /orders/:id/status`
   - Tables: `GET /tables`
   - Reservations: `GET /reservations`, `POST /reservations`

## Folder structure

- `config/` – DB connection
- `models/` – User, Category, MenuItem, Order, Table, Reservation
- `controllers/` – auth, menu, order, table, reservation
- `routes/` – API routes
- `middleware/` – auth, optionalAuth, requireRole
