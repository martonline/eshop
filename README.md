# eshop

A small e-commerce app: products, cart, checkout and an admin page.

## Tech stack
React, TypeScript, Vite, Node, Express, Drizzle ORM, PostgreSQL, Docker

## Run locally
Requires Docker and Node.js 24.

```bash
cp .env.example .env    # then change both values
docker compose up -d --build
cd server
npm ci
npx drizzle-kit migrate
```

Open http://localhost:8080

## Create an admin
Register on the site, then run this in the project root:

```bash
docker compose exec db psql -U eshop -d eshop -c "UPDATE users SET role='admin' WHERE email='you@example.com';"
```

Log out and log in again.

## Design decisions
- JWT in an httpOnly cookie; role checks on the server
- Prices are stored in cents and calculated on the server
- Checkout runs in one transaction to prevent overselling

## Not done yet
Payment, rate limiting, more tests
