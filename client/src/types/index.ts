export type Product = { id: number; name: string; price_cents: number; stock: number };
export type CartItem = { product_id: number; name: string; price_cents: number; quantity: number };
export type Order = { id: number; total_cents: number; status: string };
export type User = { userId: number; role: "customer" | "admin" };
