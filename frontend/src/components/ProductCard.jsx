import { Link } from "react-router-dom";
import { formatINR } from "../services/api.js";

export default function ProductCard({ product, onAdd, addingId }) {
  const outOfStock = product.stock < 1;

  return (
    <article className="product-card" data-testid="product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image_url} alt={product.name} />
      </Link>
      <div className="product-card-body">
        <p className="muted">{product.category}</p>
        <h3 data-testid="product-name">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="price" data-testid="product-price">
          {formatINR(product.price)}
        </p>
        <p className="muted">{outOfStock ? "Out of stock" : `${product.stock} in stock`}</p>
        <button
          type="button"
          data-testid="add-to-cart"
          disabled={outOfStock || addingId === product.id}
          onClick={() => onAdd(product.id)}
        >
          {outOfStock ? "Out of stock" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
