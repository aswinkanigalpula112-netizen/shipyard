"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="state-page" role="alert">
      <p className="eyebrow">A TEMPORARY DETOUR</p>
      <h1>We lost the<br /><em>trail.</em></h1>
      <p className="state-copy">Something went wrong while loading this page. Give it another try.</p>
      <button className="state-retry" onClick={() => reset()}>TRY AGAIN <span aria-hidden="true">↻</span></button>
    </main>
  );
}
