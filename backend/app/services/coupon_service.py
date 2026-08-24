from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models import Coupon


def apply_coupon(db: Session, code: str, subtotal: float) -> tuple[Coupon, float, float]:
    # TODO STUDENT:
    # 1. Find the coupon by code (ignore case).
    # 2. Reject if it does not exist.
    # 3. Reject if is_active is False.
    # 4. Reject if expires_at is in the past (EXPIRED10).
    # 5. Reject if subtotal is below min_order_value.
    # 6. If discount_type is "percent", apply percent then cap with max_discount.
    # 7. If discount_type is "fixed", apply the flat amount without exceeding subtotal.
    # 8. Final amount cannot be negative.
    # Return (coupon, discount, total).
    raise HTTPException(
        status.HTTP_501_NOT_IMPLEMENTED,
        "Workshop task: Implement coupon functionality.",
    )
