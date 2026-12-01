import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <Link className="wordmark" href="/">SHIPYARD<span>®</span></Link>
      <p className="eyebrow">A WRONG TURN</p>
      <h1>This trail<br /><em>ends here.</em></h1>
      <p>The product you were looking for isn’t in this collection.</p>
      <Link className="return-button" href="/">BACK TO THE COLLECTION <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
