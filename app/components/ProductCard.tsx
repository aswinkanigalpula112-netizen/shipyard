import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div
        className="product-card-art"
        style={{ backgroundColor: product.color }}
        aria-hidden="true"
      >
        <span className="product-mark">{product.mark}</span>
        <span className="art-orbit" />
        <span className="art-caption">FIELD NOTES · 0{product.id.length % 6 + 1}</span>
      </div>
      <div className="product-card-copy">
        <div className="product-card-meta">
          <span>{product.category}</span>
          <span>${product.price}</span>
        </div>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <span className="card-link-label">Explore product <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  );
}
