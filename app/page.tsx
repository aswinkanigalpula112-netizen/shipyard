import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "Field Collection",
  description: "Purposeful outdoor gear from the ShipYard Field Collection. Explore equipment for time spent outside.",
};

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="ShipYard home">SHIPYARD<span>®</span></Link>
        <span className="header-note">Considered gear for the way out.</span>
        <span className="header-index">EST. FOR THE ELEMENTS&nbsp; / &nbsp;01—06</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow"><span className="eyebrow-line" /> EQUIPMENT FOR EVERYWHERE</p>
        <div className="hero-copy">
          <h1 id="hero-title">Go further.<br /><em>Bring less.</em></h1>
          <p>Purposeful essentials for time spent outside. Designed to go the distance, wherever you find it.</p>
        </div>
        <div className="hero-footnote"><span>01 / THE FIELD COLLECTION</span><span>MADE TO MOVE WITH YOU&nbsp; ↓</span></div>
      </section>

      <section className="catalog" aria-labelledby="catalog-title">
        <div className="section-heading">
          <div><p className="eyebrow">BUILT FOR THE OUTSIDE</p><h2 id="catalog-title">The field collection</h2></div>
          <p className="collection-count">{String(products.length).padStart(2, "0")} OBJECTS<br />ONE GOOD DIRECTION</p>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <footer className="site-footer"><span>SHIPYARD®</span><span>MADE FOR THE LONG WAY AROUND.</span><span>© 2026</span></footer>
    </main>
  );
}
