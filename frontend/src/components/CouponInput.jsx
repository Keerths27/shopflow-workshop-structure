import { useState } from "react";

export default function CouponInput({ onApply }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    // TODO STUDENT:
    // Call onApply(code) and show success or API error here.
    setIsError(true);
    setMessage("Workshop task: Implement coupon functionality.");
  }

  return (
    <form className="coupon-form" onSubmit={handleSubmit} data-testid="coupon-form">
      <label htmlFor="coupon-code">Coupon code</label>
      <div className="coupon-row">
        <input
          id="coupon-code"
          data-testid="coupon-input"
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          placeholder="WELCOME20"
        />
        <button type="submit" data-testid="apply-coupon" disabled={!code}>
          Apply
        </button>
      </div>
      {message && (
        <p className={isError ? "error" : "success"} data-testid="coupon-message" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
