import { Link, useParams } from "react-router-dom";

export default function OrderSuccess() {
  const { id } = useParams();

  return (
    <section className="success-page" data-testid="order-success">
      <h1>Order confirmation</h1>
      <p className="muted">
        This page will show a real order after you implement checkout. Order id from the URL:{" "}
        <strong data-testid="order-id">{id}</strong>
      </p>
      {/* TODO STUDENT: Call api.getOrder(id) and render customer name, items, and total. */}
      <Link to="/products" className="button-link">
        Continue shopping
      </Link>
    </section>
  );
}
