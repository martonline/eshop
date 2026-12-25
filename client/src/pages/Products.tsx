import { useEffect, useState } from "react";
import { api } from "../api";
import { ProductCard } from "../components/ProductCard";
import type { Product } from "../types";

export function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.products().then(setProducts).catch((e: Error) => setMessage(e.message));
  }, []);

  async function add(id: number) {
    try {
      const item = (await api.cart()).find((i) => i.product_id === id);
      await api.setQuantity(id, (item?.quantity ?? 0) + 1);
      setMessage("Added to cart");
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  return (
    <>
      <h1>Products</h1>
      <p>{message}</p>
      <ul>
        {products.map((p) => <ProductCard key={p.id} product={p} onAdd={() => add(p.id)} />)}
      </ul>
    </>
  );
}
