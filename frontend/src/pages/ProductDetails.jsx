import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { api, formatINR } from "../services/api.js";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await api.getProduct(id);
        if (!ignore) {
          setProduct(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleAdd(event) {
    event.preventDefault();
    setNotice("");
    try {
      await addToCart(product.id, Number(quantity));
    } catch (err) {
      setNotice(err.message);
    }
  }

  if (loading) {
    return (
      <p className="loading" data-testid="loading">
        Loading product...
      </p>
    );
  }

  if (error || !product) {
    return (
      <p className="error" role="alert" data-testid="error-message">
        {error || "Product not found."}
      </p>
    );
  }

  return (
    <article className="product-detail" data-testid="product-detail">
      <img src={product.image_url} alt={product.name} />
      <div>
        <p className="muted">{product.category}</p>
        <h1 data-testid="product-detail-name">{product.name}</h1>
        <p className="price" data-testid="product-detail-price">
          {formatINR(product.price)}
        </p>
        <p>{product.description}</p>
        <p className="muted">{product.stock < 1 ? "Out of stock" : `${product.stock} in stock`}</p>
        {notice && (
          <p className="error" data-testid="workshop-notice">
            {notice}
          </p>
        )}
        <form className="detail-actions" onSubmit={handleAdd}>
          <label htmlFor="detail-qty">Quantity</label>
          <input
            id="detail-qty"
            data-testid="detail-quantity"
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
          <button type="submit" data-testid="add-to-cart" disabled={product.stock < 1}>
            Add to cart
          </button>
        </form>
      </div>
    </article>
  );
}
