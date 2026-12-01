import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";
import DeferredProductDetails from "./DeferredProductDetails";

export async function generateMetadata({ params }: PageProps<"/products/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found",
      description: "This product is not part of the ShipYard field collection.",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: PageProps<"/products/[id]">) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="ShipYard home">SHIPYARD<span>®</span></Link>
        <span className="header-note">Considered gear for the way out.</span>
        <span className="header-index">PRODUCT&nbsp; / &nbsp;{product.id.toUpperCase()}</span>
      </header>
      <article className="detail-page">
        <Link className="back-link" href="/">← &nbsp; BACK TO THE COLLECTION</Link>
        <div className="detail-layout">
          <div className="detail-art" style={{ backgroundColor: product.color }}>
            <Image
              className="detail-photo"
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 700px) 100vw, 55vw"
              preload
            />
            <span className="detail-art-index">SHIPYARD OBJECT&nbsp; / &nbsp;0{products.indexOf(product) + 1}</span>
            <span className="detail-art-caption">BUILT FOR THE LONG WAY AROUND.</span>
          </div>
          <div className="detail-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> {product.category.toUpperCase()}</p>
            <h1>{product.name}</h1>
            <p className="detail-price">${product.price}.00 <span>USD</span></p>
            <div className="detail-rule" />
            <p className="detail-description">{product.description}</p>
            <DeferredProductDetails />
          </div>
        </div>
      </article>
      <footer className="site-footer"><span>SHIPYARD®</span><span>MADE FOR THE LONG WAY AROUND.</span><span>© 2026</span></footer>
    </main>
  );
}
