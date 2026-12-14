export default function Shelf({ title, children }) {
  return (
    <section className="shelf-section">
      <h2 className="shelf-title">{title}</h2>
      <div className="shelf-grid">{children}</div>
    </section>
  );
}
