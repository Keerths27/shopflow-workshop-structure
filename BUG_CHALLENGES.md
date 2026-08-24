# Bug challenges

The starter repository is not randomly broken. Products work.

Use these tickets **after** you implement cart, coupon, and checkout. Try to reproduce each one. If you can, fix it. Solutions are not provided.

---

## BUG-001 Quantity greater than stock

Can a shopper reserve more units than `products.stock` by calling the API twice or by typing a large quantity?

---

## BUG-002 Zero quantity

What happens on `PUT /api/cart/{id}` with `{ "quantity": 0 }`? Should that be a delete, or a 400?

---

## BUG-003 Expired coupon accepted

`EXPIRED10` is seeded with `expires_at = 2024-01-01`. Does your service still apply it?

---

## BUG-004 Maximum coupon discount not respected

WELCOME20 is 20% with a **₹300** cap. On a ₹29,990 cart, is the discount 300 or 5998?

---

## BUG-005 Empty cart checkout

Can `POST /api/orders` succeed when there are no cart lines?

---

## BUG-006 Incorrect final amount

Does the confirmation page or order row use a number from React state, or the total the server stored?

If the student can change the HTML total in DevTools, does the database still have the correct amount?
