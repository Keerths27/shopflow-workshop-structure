import { formatINR } from "../services/api.js";

export default function CartSummary({ subtotal, discount = 0, total }) {
  const payable = total ?? subtotal - discount;

  return (
    <dl className="summary" data-testid="cart-summary">
      <div>
        <dt>Subtotal</dt>
        <dd data-testid="cart-subtotal">{formatINR(subtotal)}</dd>
      </div>
      <div>
        <dt>Discount</dt>
        <dd data-testid="cart-discount">{formatINR(discount)}</dd>
      </div>
      <div className="summary-total">
        <dt>Total</dt>
        <dd data-testid="cart-total">{formatINR(payable)}</dd>
      </div>
    </dl>
  );
}
