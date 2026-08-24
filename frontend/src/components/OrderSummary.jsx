import { formatINR } from "../services/api.js";
import CartSummary from "./CartSummary.jsx";

export default function OrderSummary({ items, subtotal, discount, total, couponCode }) {
  return (
    <aside className="order-summary" data-testid="order-summary">
      <h2>Order summary</h2>
      <ul>
        {items.map((item) => (
          <li key={item.product_id || item.id}>
            <span>
              {item.name || item.product_name} × {item.quantity}
            </span>
            <span>{formatINR(item.line_total)}</span>
          </li>
        ))}
      </ul>
      {couponCode && <p className="muted">Coupon: {couponCode}</p>}
      <CartSummary subtotal={subtotal} discount={discount} total={total} />
    </aside>
  );
}
