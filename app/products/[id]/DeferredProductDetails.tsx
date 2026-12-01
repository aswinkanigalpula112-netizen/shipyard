"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

function ProductDetailsFallback() {
  return (
    <div className="deferred-details-fallback" role="status" aria-label="Loading product details">
      <span className="fallback-line fallback-line-short" />
      <span className="fallback-line" />
      <span className="fallback-line fallback-line-medium" />
    </div>
  );
}

const ProductDetailsContent = dynamic(() => import("./ProductDetailsContent"), {
  loading: ProductDetailsFallback,
});

export default function DeferredProductDetails() {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      const timeout = globalThis.setTimeout(() => setShouldLoad(true), 0);
      return () => globalThis.clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="deferred-details"
      aria-label="Additional product details"
      aria-busy={!shouldLoad}
    >
      {shouldLoad ? <ProductDetailsContent /> : <ProductDetailsFallback />}
    </section>
  );
}
