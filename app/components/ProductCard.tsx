import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div
        className="product-card-art"
        style={{ backgroundColor: product.color }}
      >
        <Image
          className="product-photo"
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 28vw"
        />
        <span className="art-caption">FIELD COLLECTION · 2026</span>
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
