# ShopFlow workshop flow

You are joining a product that already exists. Products ship. Cart does not.

```
Business requirement
    → Jira-style ticket
    → Understand existing code
    → AI-assisted analysis
    → Implementation
    → API testing
    → UI testing
    → Automation
    → Git
    → CI/CD
```

## Suggested 3-hour plan

| Time | What you do |
| --- | --- |
| 0:00–0:15 | Clone, start backend + frontend, open `/docs` |
| 0:15–0:25 | Read `STUDENT_TASKS.md` TASK 1 and `JIRA_TASKS.md` SHOP-101 |
| 0:25–0:40 | Trace Add to cart from the button to `cart_service.py` |
| 0:40–1:20 | Implement TASK 1–3 (cart) |
| 1:20–1:50 | Implement TASK 4 (coupon) |
| 1:50–2:15 | Implement TASK 5 (checkout) if time |
| 2:15–2:35 | Postman + one Pytest case |
| 2:35–2:55 | Branch, commit, pull request |
| 2:55–3:00 | Recap |

Pairs: one person types, one person reviews.

## How to start

1. Run the app (README).
2. Confirm products load. Search `sony`.
3. Click **Add to cart**. You should see:  
   `Workshop task: Implement cart functionality.`
4. That message is the starting line, not a bug in the starter.

## Facilitator notes

- Do not hand out the complete ShopFlow solution during the lab.
- If a pair finishes early, give them `BUG_CHALLENGES.md`.
- If a pair is stuck, ask them to read the product service first — it is the pattern to copy.
