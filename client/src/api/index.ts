import type { CartItem, Order, Product, User } from "../types";

export async function request<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json();
  if (!res.ok) throw new Error(typeof data.error === "string" ? data.error : "Invalid input");
  return data;
}

export const api = {
  products: () => request<Product[]>("/products"),
  me: () => request<User>("/auth/me"),
  register: (email: string, password: string) => request("/auth/register", "POST", { email, password }),
  login: (email: string, password: string) => request("/auth/login", "POST", { email, password }),
  logout: () => request("/auth/logout", "POST"),
  cart: () => request<CartItem[]>("/cart"),
  setQuantity: (id: number, quantity: number) => request(`/cart/${id}`, "PUT", { quantity }),
  removeItem: (id: number) => request(`/cart/${id}`, "DELETE"),
  orders: () => request<Order[]>("/orders"),
  checkout: () => request<Order>("/orders", "POST"),
  pay: (id: number) => request<{ url: string }>(`/orders/${id}/pay`, "POST"),
};

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;
