export default function Loading() {
  return (
    <main className="state-page" aria-busy="true" aria-live="polite">
      <span className="state-spinner" aria-hidden="true" />
      <p className="eyebrow">SHIPYARD®</p>
      <h1>Finding your<br /><em>way out.</em></h1>
      <p className="state-copy">The collection is on its way.</p>
    </main>
  );
}
