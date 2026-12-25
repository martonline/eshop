import { money } from "../api";
import type { Product } from "../types";

export function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <li>
      {product.name}: {money(product.price_cents)} ({product.stock} in stock){" "}
      <button onClick={onAdd} disabled={product.stock === 0}>Add to cart</button>
    </li>
  );
}
