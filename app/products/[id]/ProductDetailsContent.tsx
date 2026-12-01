"use client";

import Link from "next/link";

export default function ProductDetailsContent() {
  return (
    <>
      <p className="detail-note">Thoughtfully made with durable materials and considered details, so you can focus on the miles and moments ahead.</p>
      <div className="detail-rule" />
      <p className="detail-spec"><span>COLLECTION</span><span>FIELD / 2026</span></p>
      <p className="detail-spec"><span>DESIGNED FOR</span><span>THE LONG WAY AROUND</span></p>
      <Link className="return-button" href="/">DISCOVER THE COLLECTION <span aria-hidden="true">↗</span></Link>
    </>
  );
}
