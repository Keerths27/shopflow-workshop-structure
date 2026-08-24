from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models import User
from app.schemas import OrderCreateIn, OrderOut


def create_order(db: Session, user: User, payload: OrderCreateIn) -> OrderOut:
    # TODO STUDENT:
    # 1. Reject checkout if the cart is empty.
    # 2. Re-check stock for every cart line.
    # 3. Calculate subtotal on the server.
    # 4. If coupon_code is sent, apply coupon_service (after you implement it).
    # 5. Create the Order and OrderItem rows.
    # 6. Reduce product.stock.
    # 7. Clear the cart.
    # 8. Return OrderOut. Never trust a total sent by the browser.
    raise HTTPException(
        status.HTTP_501_NOT_IMPLEMENTED,
        "Workshop task: Implement checkout functionality.",
    )


def get_order(db: Session, order_id: int) -> OrderOut:
    # TODO STUDENT:
    # Load the order by id.
    # Return 404 if it does not exist.
    # Include order items in the response.
    raise HTTPException(
        status.HTTP_501_NOT_IMPLEMENTED,
        "Workshop task: Implement checkout functionality.",
    )
