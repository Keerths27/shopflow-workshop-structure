import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, onAdd, addingId }) {
  if (!products.length) {
    return <p data-testid="empty-products">No products match your search.</p>;
  }

  return (
    <section className="product-grid" data-testid="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} addingId={addingId} />
      ))}
    </section>
  );
}
