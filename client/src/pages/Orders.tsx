import { useEffect, useState } from "react";
import { api, money } from "../api";
import type { Order } from "../types";

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.orders().then(setOrders).catch((e: Error) => setError(e.message));
  }, []);

  return (
    <>
      <h1>Orders</h1>
      <p>{error}</p>
      <ul>
        {orders.map((o) => <li key={o.id}>#{o.id}: {money(o.total_cents)} ({o.status}) {o.status === "pending" && <button onClick={() => api.pay(o.id).then((r) => window.location.assign(r.url)).catch((e: Error) => setError(e.message))}>Pay</button>}</li>)}
      </ul>
    </>
  );
}
