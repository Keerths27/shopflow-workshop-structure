export default function CheckoutForm({ form, onChange, onSubmit }) {
  function update(event) {
    onChange({ ...form, [event.target.name]: event.target.value });
  }

  return (
    <form className="checkout-form" onSubmit={onSubmit} data-testid="checkout-form">
      <label htmlFor="customer_name">Full name</label>
      <input id="customer_name" name="customer_name" data-testid="checkout-name" value={form.customer_name} onChange={update} required minLength={2} />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" data-testid="checkout-email" value={form.email} onChange={update} required />

      <label htmlFor="phone">Mobile number</label>
      <input
        id="phone"
        name="phone"
        data-testid="checkout-phone"
        value={form.phone}
        onChange={update}
        required
        pattern="[6-9][0-9]{9}"
        title="Enter a 10-digit Indian mobile number"
      />

      <label htmlFor="address">Delivery address</label>
      <textarea id="address" name="address" data-testid="checkout-address" value={form.address} onChange={update} required minLength={10} rows={3} />

      <button type="submit" data-testid="place-order">
        Place order
      </button>
    </form>
  );
}
