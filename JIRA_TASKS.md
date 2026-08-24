# Jira-style tickets

Pick one ticket. Open a branch named after it.

---

## SHOP-101 Implement Add to Cart

**Priority:** P0

**Description**  
`POST /api/cart` and the Add to cart button currently return a workshop message. Implement real persistence for the guest user.

**User story**  
As a shopper, I want to add a product to my cart, so that I can buy more than one item.

**Acceptance criteria**

- [ ] 201 on success
- [ ] 404 if the product does not exist
- [ ] Quantity and stock validated
- [ ] Same product added twice increases quantity
- [ ] UI reflects the API

**Definition of Done**  
Swagger demo + teammate review. No fake 200 with empty data.

---

## SHOP-102 Update Cart Quantity

**Priority:** P0

**Description**  
`PUT /api/cart/{cart_item_id}` must change quantity and recompute totals on the server.

**User story**  
As a shopper, I want to change quantity without removing the line.

**Acceptance criteria**

- [ ] Valid update returns 200 and new subtotal
- [ ] Over-stock rejected
- [ ] Missing item 404
- [ ] Cart + / − buttons work

**Definition of Done**  
Manual test in UI and Postman.

---

## SHOP-103 Remove Cart Item

**Priority:** P0

**Description**  
`DELETE /api/cart/{cart_item_id}` removes one line.

**User story**  
As a shopper, I want to remove an item I no longer want.

**Acceptance criteria**

- [ ] Item gone after delete
- [ ] 404 if id is wrong
- [ ] Empty cart copy shows when no lines remain

**Definition of Done**  
Reviewed with SHOP-101/102 if they share the service file.

---

## SHOP-104 Implement Coupon Validation

**Priority:** P0

**Description**  
Coupons are seeded. Validation is not. Implement `coupon_service.apply_coupon` using the rules in STUDENT_TASKS.md.

**User story**  
As finance, I want max caps so WELCOME20 cannot discount ₹5,998 on headphones.

**Acceptance criteria**

- [ ] Invalid / expired / min-order / max-cap all covered
- [ ] Subtotal loaded from the cart, not from the client
- [ ] Final total ≥ 0

**Definition of Done**  
Postman shows ₹300 off a Sony cart for WELCOME20.

---

## SHOP-105 Implement Checkout

**Priority:** P0

**Description**  
Create an order from the current cart. Decrease stock. Clear cart. Show confirmation.

**User story**  
As a shopper, I want an order number after I submit my address.

**Acceptance criteria**

- [ ] 201 with items and totals
- [ ] Empty cart 400
- [ ] Invalid customer 422
- [ ] Stock updated
- [ ] Confirmation page reads the API

**Definition of Done**  
One full UI checkout on a laptop.

---

## SHOP-106 Add API Test Coverage

**Priority:** P1

**Description**  
Replace the TODO comments in `backend/tests/test_cart.py`, `test_coupons.py`, and `test_orders.py`.

**User story**  
As a developer, I want Pytest to fail if someone removes the stock check.

**Acceptance criteria**

- [ ] Tests use fixtures
- [ ] Failure cases included
- [ ] `pytest` green

**Definition of Done**  
CI job can run these files.

---

## SHOP-107 Add Playwright Checkout Automation

**Priority:** P1

**Description**  
Add a Chromium test for the happy-path checkout. Use `data-testid`.

**User story**  
As QA, I want checkout automated.

**Acceptance criteria**

- [ ] No XPath
- [ ] Lands on order confirmation
- [ ] Fails if checkout is still a stub

**Definition of Done**  
`npx playwright test` includes the new spec.

---

## SHOP-108 Improve CI Pipeline

**Priority:** P1

**Description**  
Starter CI only runs product Pytest and the frontend build. After tests exist, run them in GitHub Actions.

**User story**  
As a tech lead, I want the pipeline to match what we run locally.

**Acceptance criteria**

- [ ] Workflow runs the new tests
- [ ] Frontend build still runs
- [ ] Actions green on the PR

**Definition of Done**  
Screenshot or link to a green run.
