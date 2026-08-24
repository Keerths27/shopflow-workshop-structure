# Student tasks

Work in order if you can. Finish TASK 1 before TASK 5.

Do not look for a hidden solution file. There is none.

---

## TASK 1: Implement Add to Cart

**Business requirement**  
A shopper can add a catalogue product to the guest cart.

**User story**  
As a shopper, I want to add a product to my cart, so that I can buy it later.

**Acceptance criteria**

- [ ] `POST /api/cart` with `{ "product_id": 1, "quantity": 1 }` returns **201**
- [ ] Unknown product returns **404**
- [ ] Quantity less than 1 returns **400** or **422**
- [ ] Quantity above stock returns **400**
- [ ] Adding the same product again increases quantity
- [ ] UI Add to cart updates the cart after the API works

**Files to investigate**

- `backend/app/services/cart_service.py`
- `backend/app/routers/cart.py`
- `frontend/src/context/CartContext.jsx`
- `frontend/src/services/api.js`

**Expected behavior**  
Navbar cart count increases. `GET /api/cart` lists the item with a server-calculated `line_total`.

**Test scenarios**  
Happy path; missing product; overselling stock.

---

## TASK 2: Implement Update Cart Quantity

**Business requirement**  
The shopper can change how many units of a line they want.

**User story**  
As a shopper, I want to change quantity, so that I do not add the product again.

**Acceptance criteria**

- [ ] `PUT /api/cart/{id}` updates quantity
- [ ] Quantity above stock is rejected
- [ ] Cart item that is not yours / missing returns **404**
- [ ] UI + / − buttons call this API

**Files to investigate**

- `backend/app/services/cart_service.py` → `update_cart_item`
- `frontend/src/components/CartItem.jsx`
- `frontend/src/pages/Cart.jsx`

**Expected behavior**  
Subtotal changes when quantity changes.

**Test scenarios**  
Set quantity to 2; set quantity above stock; unknown cart item id.

---

## TASK 3: Implement Remove from Cart

**Business requirement**  
The shopper can drop a line from the cart.

**User story**  
As a shopper, I want to remove an item, so that I do not pay for it.

**Acceptance criteria**

- [ ] `DELETE /api/cart/{id}` removes the row
- [ ] Missing id returns **404**
- [ ] UI Remove button works

**Files to investigate**

- `backend/app/services/cart_service.py` → `remove_cart_item`
- `frontend/src/pages/Cart.jsx`

**Expected behavior**  
Empty cart message appears when the last item is removed.

**Test scenarios**  
Remove one of two items; remove the last item; delete an id that does not exist.

---

## TASK 4: Implement Coupon Validation

**Business requirement**  
Only valid coupons change the price. Rules live on the server.

Seeded codes:

| Code | Rule |
| --- | --- |
| WELCOME20 | 20%, min ₹500, cap ₹300 |
| STUDENT10 | 10%, min ₹500, cap ₹200 |
| FLAT100 | ₹100, min ₹1000 |
| EXPIRED10 | expired |

**User story**  
As a shopper, I want a valid coupon applied, so that I pay less.  
As finance, I want a max cap, so 20% cannot wipe a ₹30,000 order.

**Acceptance criteria**

- [ ] Unknown code → 404
- [ ] Expired → 400
- [ ] Below min order → 400
- [ ] WELCOME20 on Sony headphones (₹29,990) → discount **₹300**
- [ ] Total is never negative
- [ ] Request body does not include a client-calculated subtotal

**Files to investigate**

- `backend/app/services/coupon_service.py`
- `backend/app/routers/coupons.py`
- `frontend/src/components/CouponInput.jsx`
- `backend/app/seed.py` (coupon rows)

**Expected behavior**  
Cart summary shows discount and new total from the API.

**Test scenarios**  
Valid, invalid, expired, min order, max cap, FLAT100.

---

## TASK 5: Implement Checkout

**Business requirement**  
A valid cart becomes an order. Stock goes down. Cart is cleared.

**User story**  
As a shopper, I want to place an order, so that I get a confirmation number.

**Acceptance criteria**

- [ ] Valid customer + non-empty cart → **201**
- [ ] Empty cart → **400**
- [ ] Bad email or phone → **422**
- [ ] Order items are stored
- [ ] Stock is reduced
- [ ] Cart is empty afterwards
- [ ] Confirmation page loads `GET /api/orders/{id}`

**Files to investigate**

- `backend/app/services/order_service.py`
- `frontend/src/pages/Checkout.jsx`
- `frontend/src/pages/OrderSuccess.jsx`

**Expected behavior**  
`/order-success/1` shows the real total, not a placeholder.

**Test scenarios**  
Happy path; empty cart; invalid phone; checkout with WELCOME20.

---

## TASK 6: Write API Tests

**Business requirement**  
The next student must not break coupons by accident.

**User story**  
As a developer, I want Pytest cases, so that regressions fail in CI.

**Acceptance criteria**

- [ ] `test_cart.py`, `test_coupons.py`, and `test_orders.py` have real tests
- [ ] Tests use the existing `client` fixture
- [ ] `pytest` is green

**Files to investigate**

- `backend/tests/`
- `backend/tests/conftest.py`

**Expected behavior**  
`pytest` reports more than the product tests.

**Test scenarios**  
See comments inside each test file.

---

## TASK 7: Write Playwright Checkout Test

**Business requirement**  
A CSS change should not silently break Place order.

**User story**  
As QA, I want a browser test for checkout.

**Acceptance criteria**

- [ ] Test uses `data-testid`, not XPath
- [ ] Flow: add product → checkout form → confirmation
- [ ] Test fails if Place order is still a stub

**Files to investigate**

- `e2e/tests/products.spec.js`
- `frontend` `data-testid` attributes

**Expected behavior**  
`npx playwright test` covers checkout after TASK 5.

**Test scenarios**  
One happy-path checkout.

---

## TASK 8: Create a Git Feature Branch

**Business requirement**  
`main` stays demo-ready.

**User story**  
As a developer, I want a branch named after my ticket.

**Acceptance criteria**

- [ ] Branch name like `feature/SHOP-101-add-to-cart`
- [ ] Commits explain *why*
- [ ] You do not commit `.venv` or `node_modules`

**Files to investigate**  
`.gitignore`

**Expected behavior**  
`git status` is clean on the feature branch after commit.

**Test scenarios**  
`git log -1` is readable by a teammate.

---

## TASK 9: Create a Pull Request

**Business requirement**  
A second person reviews before merge.

**User story**  
As a tech lead, I want a PR with a test plan.

**Acceptance criteria**

- [ ] PR title includes the ticket id
- [ ] Description has why / what / how to test
- [ ] CI is attached to the PR

**Files to investigate**  
GitHub Pull requests tab

**Expected behavior**  
Reviewer can follow the test plan in 5 minutes.

**Test scenarios**  
Open the PR on GitHub and read it yourself first.

---

## TASK 10: Make CI pass after adding tests

**Business requirement**  
Broken main is visible before the next class.

**User story**  
As a tech lead, I want CI to run the new tests.

**Acceptance criteria**

- [ ] `.github/workflows/ci.yml` runs your new Pytest files (or all of `pytest`)
- [ ] Frontend still builds
- [ ] Actions tab is green

**Files to investigate**

- `.github/workflows/ci.yml`

**Expected behavior**  
A failing coupon test fails the workflow.

**Test scenarios**  
Push a deliberate fail on a branch, then revert.
