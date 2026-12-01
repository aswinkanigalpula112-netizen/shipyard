import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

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
          <div className="detail-art" style={{ backgroundColor: product.color }} aria-label={`${product.name} product artwork`} role="img">
            <span className="detail-art-index">SHIPYARD OBJECT&nbsp; / &nbsp;0{products.indexOf(product) + 1}</span>
            <span className="detail-mark">{product.mark}</span>
            <span className="art-orbit" />
            <span className="detail-art-caption">BUILT FOR THE LONG WAY AROUND.</span>
          </div>
          <div className="detail-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> {product.category.toUpperCase()}</p>
            <h1>{product.name}</h1>
            <p className="detail-price">${product.price}.00 <span>USD</span></p>
            <div className="detail-rule" />
            <p className="detail-description">{product.description}</p>
            <p className="detail-note">Thoughtfully made with durable materials and considered details, so you can focus on the miles and moments ahead.</p>
            <div className="detail-rule" />
            <p className="detail-spec"><span>COLLECTION</span><span>FIELD / 2026</span></p>
            <p className="detail-spec"><span>DESIGNED FOR</span><span>THE LONG WAY AROUND</span></p>
            <Link className="return-button" href="/">DISCOVER THE COLLECTION <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </article>
      <footer className="site-footer"><span>SHIPYARD®</span><span>MADE FOR THE LONG WAY AROUND.</span><span>© 2026</span></footer>
    </main>
  );
}
