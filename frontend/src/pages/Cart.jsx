import { Link } from "react-router-dom";
import CartItem from "../components/CartItem.jsx";
import CartSummary from "../components/CartSummary.jsx";
import CouponInput from "../components/CouponInput.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { cart, coupon, message, updateQuantity, removeItem, applyCoupon } = useCart();
  const discount = coupon ? coupon.discount : 0;
  const total = coupon ? coupon.total : cart.subtotal;

  return (
    <section className="cart-page" data-testid="cart-page">
      <h1>Shopping cart</h1>
      <p className="muted">The layout is ready. Wire it to the API in TASK 1–4.</p>
      {message && (
        <p className="error" role="alert" data-testid="workshop-notice">
          {message}
        </p>
      )}

      {cart.items.length === 0 ? (
        <p data-testid="empty-cart">Your cart is empty. Add products after you implement cart functionality.</p>
      ) : (
        <div>
          {cart.items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={(row) => updateQuantity(row.id, row.quantity + 1)}
              onDecrease={(row) => updateQuantity(row.id, row.quantity - 1)}
              onRemove={removeItem}
            />
          ))}
        </div>
      )}

      <div className="cart-layout" style={{ marginTop: "1rem" }}>
        <div>
          <CouponInput onApply={applyCoupon} />
        </div>
        <aside className="cart-side">
          <CartSummary subtotal={cart.subtotal} discount={discount} total={total} />
          <Link to="/checkout" className="button-link" data-testid="checkout-button">
            Go to checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}
