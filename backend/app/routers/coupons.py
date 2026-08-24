from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import CouponApplyIn, CouponApplyOut
from app.services.coupon_service import apply_coupon

router = APIRouter(prefix="/api/coupons", tags=["Coupons"])


@router.post("/apply", response_model=CouponApplyOut, summary="Apply a coupon to the current cart [STUDENT TASK]")
def apply_coupon_to_cart(payload: CouponApplyIn, db: Session = Depends(get_db)):
    # TODO STUDENT:
    # Load the current cart subtotal from the database first.
    # Do not accept a subtotal from the request body.
    # Then call apply_coupon(db, payload.code, subtotal).
    coupon, discount, total = apply_coupon(db, payload.code, subtotal=0)
    return CouponApplyOut(
        code=coupon.code,
        discount=discount,
        subtotal=0,
        total=total,
        message=f"Coupon {coupon.code} applied.",
    )
