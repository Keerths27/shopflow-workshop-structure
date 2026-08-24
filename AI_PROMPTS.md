# AI prompts for ShopFlow students

Use AI to think. Do not ask it to finish the whole workshop in one shot.

Good prompts: give the file name, ask for reasoning, ask what is missing.

Bad prompts: "implement cart, coupon, checkout, tests, and CI."

---

## 1. Requirement analysis

I am a student on ShopFlow. Products already work. Cart, coupon, and checkout return HTTP 501.

Explain TASK 1 (Add to Cart) in plain language. List assumptions. Ask me if a rule is unclear. Do not write the implementation.

---

## 2. Finding edge cases

Here is the coupon table: WELCOME20 20% min 500 cap 300; STUDENT10 10% min 500 cap 200; FLAT100 flat 100 min 1000; EXPIRED10 expired.

List edge cases I must handle. Do not give me the finished Python function.

---

## 3. Understanding existing code

I will paste `backend/app/services/product_service.py` and `backend/app/routers/products.py`.

Explain the request path for GET /api/products. What should I copy when I implement cart? Do not rewrite the files.

---

## 4. Architecture analysis

ShopFlow folders: routers, schemas, services, models.

Where should stock checks live, and why not in the React page? Keep the answer short. Do not introduce Redis or microservices.

---

## 5. Implementing cart

I am editing `cart_service.py`. The function `add_to_cart` currently raises 501.

List the steps I should code, in order. Point out validations. Show a small sketch, not the full file. Ask if the guest user is already provided.

---

## 6. Implementing coupon

I implemented a percent discount but I am unsure about max_discount.

Walk through WELCOME20 on a cart of 29990. What should discount be, and why? Then tell me which lines in my function (I will paste it) are wrong. Do not replace the whole function unless I ask.

---

## 7. Implementing checkout

Checkout must reject an empty cart, reduce stock, and clear cart items.

Give me a checklist. Do not write `create_order` for me. Ask what I already stored on Order vs OrderItem.

---

## 8. Debugging

I expected [behaviour]. I got [status code and message].

I changed [files].

List the three most likely causes. Tell me what to print or call in Swagger first. Do not regenerate the project.

---

## 9. Generating API tests

I finished cart_service. Using our existing TestClient fixture in `conftest.py`, suggest 5 Pytest functions and their assertions.

Do not invent endpoints. Keep tests short enough for a workshop.

---

## 10. Generating Playwright tests

Write one Playwright test that adds the first product and opens /cart.

Use getByTestId only. The cart is a workshop task — say what will fail if add-to-cart is still a stub. Do not use XPath.

---

## 11. Code review

Review this diff as a senior engineer talking to a student:

```
[paste]
```

Check validation, status codes, and whether totals are calculated on the server. Be specific. Do not demand enterprise patterns.

---

## 12. Explaining unfamiliar code

Explain this FastAPI / SQLAlchemy snippet like I know Python but not web APIs:

```
[paste]
```

Define new words once. Do not change the code unless I ask.
