import { formatINR } from "../services/api.js";

export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <article className="cart-item" data-testid="cart-item">
      <img src={item.image_url} alt={item.name} />
      <div>
        <h3 data-testid="cart-item-name">{item.name}</h3>
        <p className="price">{formatINR(item.price)}</p>
        <div className="qty-row">
          <button type="button" data-testid="quantity-decrease" aria-label="Decrease quantity" onClick={() => onDecrease(item)}>
            −
          </button>
          <input data-testid="quantity-input" aria-label="Quantity" type="number" value={item.quantity} readOnly />
          <button type="button" data-testid="quantity-increase" aria-label="Increase quantity" onClick={() => onIncrease(item)}>
            +
          </button>
        </div>
      </div>
      <div className="cart-item-actions">
        <p className="price">{formatINR(item.line_total)}</p>
        <button type="button" className="linkish" data-testid="remove-item" onClick={() => onRemove(item.id)}>
          Remove
        </button>
      </div>
    </article>
  );
}
