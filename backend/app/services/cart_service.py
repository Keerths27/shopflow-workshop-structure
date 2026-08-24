from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models import User
from app.schemas import CartOut


def get_cart(db: Session, user: User) -> CartOut:
    # TODO STUDENT:
    # 1. Load cart_items for this user.
    # 2. Join each item with its product.
    # 3. Calculate line_total and subtotal on the server.
    # 4. Return CartOut. Do not trust numbers from the browser.
    raise HTTPException(
        status.HTTP_501_NOT_IMPLEMENTED,
        "Workshop task: Implement cart functionality.",
    )


def add_to_cart(db: Session, user: User, product_id: int, quantity: int) -> CartOut:
    # TODO STUDENT:
    # Validate product existence.
    # Validate quantity (must be at least 1).
    # Check available stock.
    # Create a new cart item or increase quantity if the product is already in the cart.
    # Return the updated cart.
    raise HTTPException(
        status.HTTP_501_NOT_IMPLEMENTED,
        "Workshop task: Implement cart functionality.",
    )


def update_cart_item(db: Session, user: User, cart_item_id: int, quantity: int) -> CartOut:
    # TODO STUDENT:
    # Find the cart item that belongs to this user.
    # Reject quantity < 1.
    # Reject quantity greater than product.stock.
    # Save the new quantity and return the updated cart.
    raise HTTPException(
        status.HTTP_501_NOT_IMPLEMENTED,
        "Workshop task: Implement cart functionality.",
    )


def remove_cart_item(db: Session, user: User, cart_item_id: int) -> CartOut:
    # TODO STUDENT:
    # Find the cart item that belongs to this user.
    # Delete it.
    # Return the updated cart.
    raise HTTPException(
        status.HTTP_501_NOT_IMPLEMENTED,
        "Workshop task: Implement cart functionality.",
    )
