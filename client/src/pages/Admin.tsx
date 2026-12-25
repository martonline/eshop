import { useEffect, useState } from "react";
import { api, money } from "../api";
import { adminApi } from "../api/admin";
import type { Product } from "../types";

export function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const load = () => api.products().then(setProducts);
  useEffect(() => { load().catch((e: Error) => setError(e.message)); }, []);

  async function run(action: () => Promise<unknown>) {
    try {
      setError("");
      await action();
      await load();
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  }

  function reset() {
    setEditId(null);
    setName("");
    setPrice("");
  }

  async function save() {
    const data = { name, price_cents: Math.round(Number(price) * 100) };
    const ok = await run(() => (editId === null ? adminApi.create(data) : adminApi.update(editId, data)));
    if (ok) reset();
  }

  return (
    <>
      <h1>Admin</h1>
      <p>{error}</p>
      <form onSubmit={(e) => { e.preventDefault(); save(); }}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Price" type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <button type="submit">{editId === null ? "Add" : "Save"}</button>
        {editId !== null && <button type="button" onClick={reset}>Cancel</button>}
      </form>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name}: {money(p.price_cents)}, stock {p.stock}{" "}
            <button onClick={() => run(() => adminApi.stock(p.id, 1))}>+1</button>
            <button onClick={() => run(() => adminApi.stock(p.id, -1))} disabled={p.stock === 0}>-1</button>
            <button onClick={() => { setEditId(p.id); setName(p.name); setPrice(String(p.price_cents / 100)); }}>Edit</button>
            <button onClick={() => run(() => adminApi.remove(p.id))}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  );
}
