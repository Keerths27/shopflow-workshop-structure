from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.routers.cart import get_guest_user
from app.schemas import OrderCreateIn, OrderOut
from app.services import order_service

router = APIRouter(prefix="/api/orders", tags=["Orders"])


@router.post("", response_model=OrderOut, status_code=201, summary="Place an order [STUDENT TASK]")
def create_order(
    payload: OrderCreateIn,
    db: Session = Depends(get_db),
    user: User = Depends(get_guest_user),
):
    return order_service.create_order(db, user, payload)


@router.get("/{order_id}", response_model=OrderOut, summary="Get an order [STUDENT TASK]")
def get_order(order_id: int, db: Session = Depends(get_db)):
    return order_service.get_order(db, order_id)
