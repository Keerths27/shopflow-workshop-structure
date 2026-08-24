import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.database import Base, SessionLocal, engine
from app.routers import cart, coupons, orders, products
from app.schemas import HealthOut
from app.seed import seed_database


@asynccontextmanager
async def lifespan(_app: FastAPI):
    if os.getenv("TESTING") != "1":
        Base.metadata.create_all(bind=engine)
        db = SessionLocal()
        try:
            seed_database(db)
        finally:
            db.close()
    yield


app = FastAPI(
    title="ShopFlow API (Workshop Starter)",
    description=(
        "Student starter API. Product endpoints work. "
        "Cart, coupon, and checkout return HTTP 501 until you implement them."
    ),
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products.router)
app.include_router(cart.router)
app.include_router(coupons.router)
app.include_router(orders.router)


@app.get("/api/health", response_model=HealthOut, tags=["Health"], summary="Health check")
def health():
    return HealthOut(status="ok", service="shopflow")


@app.exception_handler(RequestValidationError)
async def validation_handler(_request: Request, exc: RequestValidationError):
    messages = []
    for error in exc.errors():
        field = " → ".join(str(part) for part in error.get("loc", []) if part != "body")
        messages.append(f"{field}: {error.get('msg')}" if field else error.get("msg"))
    return JSONResponse(
        status_code=422,
        content={"detail": messages[0] if len(messages) == 1 else messages},
    )


@app.exception_handler(Exception)
async def unexpected_error_handler(_request: Request, exc: Exception):
    if hasattr(exc, "status_code"):
        raise exc
    return JSONResponse(
        status_code=500,
        content={"detail": "An unexpected error occurred. Please try again."},
    )
