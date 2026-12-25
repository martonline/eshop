import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { api, money } from "../api";
import type { CartItem } from "../types";

export function Cart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const load = () => api.cart().then(setItems);
  useEffect(() => { load().catch((e: Error) => setError(e.message)); }, []);

  async function run(action: () => Promise<unknown>) {
    try {
      setError("");
      await action();
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function checkout() {
    try {
      await api.checkout();
      navigate("/orders");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  const total = items.reduce((sum, i) => sum + i.price_cents * i.quantity, 0);

  return (
    <>
      <h1>Cart</h1>
      <p>{error}</p>
      <ul>
        {items.map((i) => (
          <li key={i.product_id}>
            {i.name} × {i.quantity}{" "}
            <button onClick={() => run(() => api.setQuantity(i.product_id, i.quantity + 1))}>+</button>
            <button onClick={() => run(() => api.removeItem(i.product_id))}>Remove</button>
          </li>
        ))}
      </ul>
      <p>Total: {money(total)}</p>
      <button onClick={checkout} disabled={items.length === 0}>Checkout</button>
    </>
  );
}
