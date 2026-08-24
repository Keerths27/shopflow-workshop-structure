import { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid.jsx";
import SearchBar from "../components/SearchBar.jsx";
import { useCart } from "../context/CartContext.jsx";
import { api } from "../services/api.js";

export default function Products({ hideTitle = false }) {
  const { addToCart, message } = useCart();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addingId, setAddingId] = useState(null);
  const [notice, setNotice] = useState("");

  async function loadAll() {
    setLoading(true);
    setError("");
    try {
      const data = await api.getProducts();
      setProducts(data.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleSearch(event) {
    event.preventDefault();
    const term = query.trim();
    if (!term) {
      loadAll();
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await api.searchProducts(term);
      setProducts(data.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(productId) {
    setAddingId(productId);
    setNotice("");
    try {
      await addToCart(productId, 1);
    } catch (err) {
      setNotice(err.message);
    } finally {
      setAddingId(null);
    }
  }

  return (
    <section>
      {!hideTitle && <h1>Products</h1>}
      <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />
      {error && (
        <p className="error" role="alert" data-testid="error-message">
          {error}
        </p>
      )}
      {notice && (
        <p className="error" data-testid="workshop-notice">
          {notice}
        </p>
      )}
      {message && !notice && (
        <p className="error" data-testid="workshop-notice">
          {message}
        </p>
      )}
      {loading ? (
        <p className="loading" data-testid="loading">
          Loading...
        </p>
      ) : (
        <ProductGrid products={products} onAdd={handleAdd} addingId={addingId} />
      )}
    </section>
  );
}
