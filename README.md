# ShopFlow Workshop Starter

This is the **student starter** for a 3-hour industry workshop.

It is a real e-commerce codebase that already runs. **Products work.** Cart, coupons, and checkout are intentionally unfinished. Your job is to implement them the way a developer joins an existing team.

The complete solution is **not** in this repository.

## Business Context

ShopFlow is a small campus store. A shopper should be able to browse products, add them to a cart, apply a coupon, and place an order. There is no real payment and no login. Everyone uses one guest shopper.

## Workshop Objective

You will:

1. Read an existing product
2. Pick a Jira-style ticket
3. Implement one slice of business logic
4. Test it with Swagger / Postman / Pytest / Playwright
5. Open a pull request

You are **not** creating a project from zero.

## Technology Stack

- Frontend: React, Vite, JavaScript, React Router, CSS
- Backend: Python, FastAPI, Pydantic, SQLAlchemy
- Database: SQLite
- Tests: Pytest, Playwright
- Other: Git, GitHub Actions, Postman, optional Docker

## Architecture

```
Browser (React)
    → FastAPI routers
        → services (business rules)
            → SQLAlchemy models
                → SQLite
```

Prices and discounts must be calculated on the **server**.

## Project Structure

```
frontend/     UI (products work; cart/checkout are stubs)
backend/      API (products work; other services return 501)
e2e/          Playwright (product tests only)
postman/      Collection with working + [STUDENT TASK] requests
```

Search the code for `TODO STUDENT`.

## Prerequisites

- Python 3.11 or newer
- Node.js 18 or 20
- Git

## Installation

```bash
git clone <this-repo-url>
cd shopflow-workshop-starter
```

## Running Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- API: http://127.0.0.1:8000
- Swagger: http://127.0.0.1:8000/docs

Prefer `127.0.0.1` if `localhost:8000` is already used by another app.

## Running Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://127.0.0.1:5173

## Running Tests

```bash
cd backend
source .venv/bin/activate
pytest tests/test_products.py
```

Cart, coupon, and order test files are placeholders. Fill them after you implement those features.

## Running Playwright

```bash
cd frontend && npm install
cd ../e2e
npm install
npx playwright install chromium
npx playwright test
```

Only product tests run today. Add cart and checkout tests as later tasks.

## Running Postman

1. Start the backend.
2. Import `postman/ShopFlow-Starter.postman_collection.json`
3. `baseUrl` = `http://127.0.0.1:8000`
4. Product requests should return 200.
5. Requests marked **[STUDENT TASK]** return **501** until you implement them.

## Docker

Optional. Not required for the workshop.

```bash
docker compose up --build
```

## Workshop Rules

- Implement one ticket at a time.
- Do not invent extra features (login, payments, admin).
- Do not hardcode product lists in React. Use the API.
- Do not fake a successful cart or order.

## AI Usage Rules

AI is a teammate, not a vending machine.

Allowed: explain this file, list edge cases, review my diff.

Not allowed: "build the entire ShopFlow cart, coupon, and checkout for me."

Use the prompts in `AI_PROMPTS.md`.
