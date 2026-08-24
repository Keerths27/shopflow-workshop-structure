import { useState } from "react";
import CheckoutForm from "../components/CheckoutForm.jsx";
import OrderSummary from "../components/OrderSummary.jsx";
import { useCart } from "../context/CartContext.jsx";

const EMPTY_FORM = {
  customer_name: "",
  email: "",
  phone: "",
  address: "",
};

export default function Checkout() {
  const { cart, coupon } = useCart();
  const [form, setForm] = useState(EMPTY_FORM);
  const [notice, setNotice] = useState("");

  const discount = coupon ? coupon.discount : 0;
  const total = coupon ? coupon.total : cart.subtotal;

  async function handleSubmit(event) {
    event.preventDefault();
    // TODO STUDENT:
    // Call api.createOrder({ ...form, coupon_code: coupon?.code || null })
    // On success, navigate to /order-success/{id}
    // Do not mark the order as placed unless the API returns 201.
    setNotice("Workshop task: Implement checkout functionality.");
  }

  return (
    <section className="checkout-page" data-testid="checkout-page">
      <h1>Checkout</h1>
      <p className="muted">Form and summary are ready. Place order is a student task.</p>
      {notice && (
        <p className="error" role="alert" data-testid="workshop-notice">
          {notice}
        </p>
      )}
      <div className="checkout-layout">
        <CheckoutForm form={form} onChange={setForm} onSubmit={handleSubmit} />
        <OrderSummary
          items={cart.items}
          subtotal={cart.subtotal}
          discount={discount}
          total={total}
          couponCode={coupon?.code}
        />
      </div>
    </section>
  );
}
