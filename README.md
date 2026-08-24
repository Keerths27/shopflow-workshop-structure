# ShopFlow

### AI-Powered E-Commerce Engineering Workshop

ShopFlow is a simplified e-commerce application built for an industry-oriented hands-on workshop.

You will work on an **existing software product**, not a blank project. The catalogue already runs. During the session you will receive business requirements and implement features the way a developer joins a real team.

This workshop focuses on:

- Software Engineering
- Full-Stack Development
- REST APIs
- Databases
- Software Testing
- Test Automation
- Git
- CI/CD
- AI-Assisted Software Engineering

---

## Business Context

ShopFlow is a campus store. Customers should be able to:

- browse products
- search products
- view product details
- add products to a cart
- apply coupons
- check out
- place orders

There is no real payment and no login. Everyone uses one guest shopper so the class can focus on business rules, APIs, and testing.

The workshop simulates how a software team works on a product that already exists. You will receive business requirements during the session and implement features incrementally.

---

## Workshop Objective

You will learn how a software feature moves through a professional delivery path:

**Business Requirement → Software Design → Development → API → Database → Testing → Automation → Git → CI/CD**

AI will be used as an engineering assistant throughout that path.

AI should help you **understand, design, implement, test, and debug**.

Do **not** blindly copy AI-generated code. If you cannot explain a change, do not submit it.

---

## Technology Stack

**Frontend**

- React
- Vite
- JavaScript

**Backend**

- Python
- FastAPI

**Database**

- SQLite
- SQLAlchemy

**Testing**

- Pytest
- Playwright

**API Testing**

- Postman

**Version Control**

- Git
- GitHub

**CI/CD**

- GitHub Actions

**Containerization**

- Docker

**AI**

- Approved AI coding assistant

---

## System Architecture

```
Browser
  ↓
React Frontend
  ↓
REST API
  ↓
FastAPI Backend
  ↓
Service Layer
  ↓
SQLAlchemy
  ↓
SQLite Database
```

| Layer | What it does |
| --- | --- |
| Browser | The shopper’s web browser |
| React Frontend | Screens and user interactions |
| REST API | HTTP requests and JSON responses |
| FastAPI Backend | Receives requests and returns responses |
| Service Layer | Business rules (stock, totals, discounts) |
| SQLAlchemy | Talks to the database in Python |
| SQLite Database | Stores products, cart lines, orders, and related data |

Prices and discounts must be calculated on the **server**. The browser is not trusted for money.

---

## Project Structure

```
shopflow-workshop-structure/
├── README.md
├── frontend/            React application
├── backend/             FastAPI application
├── e2e/                 Playwright tests
├── postman/             Postman collection
├── .github/             CI/CD configuration
├── docker-compose.yml   Optional containerized setup
└── .gitignore
```

| Path | Purpose |
| --- | --- |
| `frontend/` | React + Vite user interface |
| `backend/` | FastAPI API, services, and SQLite |
| `e2e/` | Playwright end-to-end tests |
| `postman/` | API collection for manual testing |
| `.github/` | GitHub Actions workflow |
| `docker-compose.yml` | Optional Docker setup |

---

## Prerequisites

Install the following **before** you attend.

**Mandatory**

1. Git
2. VS Code
3. Python 3.11 or newer
4. Node.js LTS
5. npm
6. Postman
7. Google Chrome
8. GitHub account
9. Access to an approved AI assistant

**Optional**

- Docker Desktop

Docker is optional for the workshop unless the lecturer instructs otherwise.

---

## Operating System Notes

The workshop supports:

- Windows
- macOS
- Linux

Use a terminal for setup commands:

- Windows: **Command Prompt**, **PowerShell**, or the VS Code terminal
- macOS / Linux: **Terminal** or the VS Code terminal

Python virtual environment:

**Windows**

```bash
python -m venv .venv
.venv\Scripts\activate
```

**macOS / Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

On macOS and Linux, Python is often installed as `python3`. If `python` is not found, use `python3`.

On Windows PowerShell, if `.venv\Scripts\activate` is blocked, use:

```powershell
.venv\Scripts\Activate.ps1
```

---

## Git Setup

Check that Git is installed:

```bash
git --version
```

If Git asks who you are, configure it with **your** name and the email on your GitHub account:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Do not use anyone else’s GitHub credentials.

---

## Clone the Repository

```bash
git clone https://github.com/Keerths27/shopflow-workshop-structure.git
cd shopflow-workshop-structure
```

Open the project in VS Code:

```bash
code .
```

If the `code` command is unavailable, open VS Code and use **File → Open Folder**, then select `shopflow-workshop-structure`.

---

## Backend Setup

Open a terminal in the project root.

**Windows**

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

**macOS / Linux**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Start the API:

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Expected URLs:

| What | URL |
| --- | --- |
| Backend | http://127.0.0.1:8000 |
| Swagger | http://127.0.0.1:8000/docs |
| Health check | http://127.0.0.1:8000/api/health |

Prefer `127.0.0.1` if `localhost:8000` is already used by another application.

Leave this terminal running.

---

## Frontend Setup

Open a **second** terminal in the project root.

```bash
cd frontend
npm install
npm run dev
```

Expected frontend: http://localhost:5173

The Vite dev server proxies `/api` requests to the backend. Keep both terminals running while you use the app.

---

## Running the Application

You normally need **two terminals**.

**Terminal 1 — Backend**

```bash
cd backend
# activate the virtual environment first
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

**Terminal 2 — Frontend**

```bash
cd frontend
npm run dev
```

Then open http://localhost:5173 in Chrome.

```
Browser
  ↓
React
  ↓
FastAPI
  ↓
SQLite
```

The first backend start creates `backend/shopflow.db` and seeds the product catalogue.

---

## Verify the Starter Project

Complete this checklist **before** attending:

- [ ] Backend starts successfully
- [ ] http://127.0.0.1:8000/docs opens
- [ ] Health API works
- [ ] Frontend starts successfully
- [ ] ShopFlow homepage opens
- [ ] Products are displayed
- [ ] Product search works
- [ ] Product details work
- [ ] Postman opens
- [ ] Git works
- [ ] GitHub account works

---

## Pytest Setup

Backend tests use Pytest. From the `backend` folder, with the virtual environment activated:

```bash
pytest
```

or:

```bash
python -m pytest
```

Confirm that the starter tests pass **before** the workshop.

---

## Playwright Setup

Playwright tests the application in a real browser.

```bash
cd e2e
npm install
npx playwright install chromium
npx playwright test
```

The Chromium install step is required once per machine. Playwright starts the backend and frontend if they are not already running.

The starter Playwright tests should pass before the workshop.

---

## Postman Setup

1. Start the backend.
2. Open Postman.
3. Import `postman/ShopFlow-Starter.postman_collection.json`.
4. Confirm `baseUrl` is `http://127.0.0.1:8000`.
5. Send **Health check** and the product requests.

Those requests should succeed. Other requests in the collection are for work you will do during the workshop.

---

## Docker (Optional)

Docker packages the backend and frontend so they can run with one command.

If Docker Desktop is already installed:

```bash
docker compose up --build
```

- UI: http://127.0.0.1:5173
- API: http://127.0.0.1:8000
- Docs: http://127.0.0.1:8000/docs

Docker is optional. Do not skip the workshop if you do not have it.

---

## AI Preparation

AI will be used during the workshop. Have access to an approved AI assistant before you arrive.

Use these principles:

1. Understand the requirement first.
2. Ask AI to explain unfamiliar code.
3. Ask AI to identify edge cases.
4. Ask AI to help debug errors.
5. Review AI-generated code.
6. Test AI-generated code.
7. Never blindly copy code.
8. Never share confidential information.

Workshop prompts will be given during the session.

---

## Basic Knowledge Expected

You do **not** need advanced React or FastAPI knowledge.

You should be familiar with:

- basic programming
- variables
- functions
- basic JavaScript or Python
- JSON
- basic HTTP
- GET and POST
- basic SQL concepts
- basic Git concepts

The workshop will show how these ideas connect in a real application.

---

## Pre-Workshop Exploration

**Before the workshop, do not modify the project.**

Explore the running application and answer these questions:

1. What is the frontend?
2. What is the backend?
3. What database is used?
4. What is an API?
5. What happens when a user clicks Add to Cart?
6. Why does the frontend communicate with the backend?
7. What could go wrong during checkout?
8. Why do we need automated tests?
9. What is the purpose of Git?
10. Where could AI help a software engineer?

Bring your answers to the workshop.

---

## Important Workshop Rules

1. Come with the application already running.
2. Bring your laptop and charger.
3. Bring your GitHub account credentials/access.
4. Do not wait until the workshop to install software.
5. AI is allowed, but understanding is mandatory.
6. Do not copy code you cannot explain.
7. Ask questions.
8. Work collaboratively.
9. Do not share credentials or secrets.
10. Be prepared to explain your implementation.

---

## What to Bring

- Laptop
- Charger
- GitHub account
- AI account/access
- Working ShopFlow setup
- Completed pre-workshop questions

---

## Troubleshooting

**Python command not found**  
On macOS/Linux use `python3`. On Windows, reinstall Python and tick **Add python.exe to PATH**.

**Node or npm command not found**  
Install Node.js LTS from [https://nodejs.org](https://nodejs.org), then close and reopen the terminal.

**Git command not found**  
Install Git from [https://git-scm.com](https://git-scm.com), then restart the terminal.

**Port already in use**  
Something else is using `8000` or `5173`. Stop that process, or start the backend on another port (for example `--port 8001`) and keep the frontend proxy pointed at the same API.

**Virtual environment will not activate (Windows)**  
In PowerShell run `.venv\Scripts\Activate.ps1`. If execution policy blocks it, use Command Prompt instead.

**Playwright browser missing**  
From `e2e` run `npx playwright install chromium`.

**Backend not reachable**  
Confirm the backend terminal is still running and open http://127.0.0.1:8000/api/health.

**Frontend cannot connect to the backend**  
Start the backend first, then refresh http://localhost:5173. The frontend expects the API on port `8000`.

---

## Final Readiness Check

# YOU ARE READY IF:

- [ ] Git works
- [ ] VS Code works
- [ ] Python works
- [ ] Node/npm works
- [ ] Postman works
- [ ] GitHub account works
- [ ] AI assistant works
- [ ] Backend runs
- [ ] Swagger opens
- [ ] Frontend runs
- [ ] Products display
- [ ] Product search works
- [ ] Pytest passes
- [ ] Playwright passes
- [ ] You answered the 10 pre-workshop questions

Please complete this setup BEFORE attending the workshop. The hands-on session will assume that your development environment is ready.
