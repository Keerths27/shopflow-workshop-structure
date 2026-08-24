from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.schemas import CartAddIn, CartOut, CartUpdateIn
from app.seed import GUEST_EMAIL
from app.services import cart_service

router = APIRouter(prefix="/api/cart", tags=["Cart"])


def get_guest_user(db: Session = Depends(get_db)) -> User:
    """Workshop shortcut: one shared guest shopper. Do not add login."""
    user = db.query(User).filter(User.email == GUEST_EMAIL).first()
    if user is None:
        user = User(name="Guest Shopper", email=GUEST_EMAIL)
        db.add(user)
        db.commit()
        db.refresh(user)
    return user


@router.get("", response_model=CartOut, summary="Get the guest cart [STUDENT TASK]")
def get_cart(db: Session = Depends(get_db), user: User = Depends(get_guest_user)):
    return cart_service.get_cart(db, user)


@router.post("", response_model=CartOut, status_code=201, summary="Add a product to the cart [STUDENT TASK]")
def add_to_cart(
    payload: CartAddIn,
    db: Session = Depends(get_db),
    user: User = Depends(get_guest_user),
):
    return cart_service.add_to_cart(db, user, payload.product_id, payload.quantity)


@router.put("/{cart_item_id}", response_model=CartOut, summary="Update cart quantity [STUDENT TASK]")
def update_cart_item(
    cart_item_id: int,
    payload: CartUpdateIn,
    db: Session = Depends(get_db),
    user: User = Depends(get_guest_user),
):
    return cart_service.update_cart_item(db, user, cart_item_id, payload.quantity)


@router.delete("/{cart_item_id}", response_model=CartOut, summary="Remove a cart item [STUDENT TASK]")
def remove_cart_item(
    cart_item_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_guest_user),
):
    return cart_service.remove_cart_item(db, user, cart_item_id)
