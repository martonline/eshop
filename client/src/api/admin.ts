import { request } from "./index";

type ProductInput = { name: string; price_cents: number };

export const adminApi = {
  create: (data: ProductInput) => request("/products", "POST", data),
  update: (id: number, data: ProductInput) => request(`/products/${id}`, "PATCH", data),
  remove: (id: number) => request(`/products/${id}`, "DELETE"),
  stock: (id: number, change: number) =>
    request(`/products/${id}/stock`, "POST", { change, reason: "admin adjustment" }),
};
