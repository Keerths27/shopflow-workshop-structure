from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class ProductOut(BaseModel):
    id: int
    name: str
    description: str
    category: str
    price: float
    stock: int
    image_url: str
    created_at: datetime

    model_config = {"from_attributes": True}


class ProductListOut(BaseModel):
    items: list[ProductOut]
    count: int


class CartAddIn(BaseModel):
    product_id: int = Field(..., ge=1)
    quantity: int = Field(1, ge=1)


class CartUpdateIn(BaseModel):
    quantity: int = Field(..., ge=1)


class CartItemOut(BaseModel):
    id: int
    product_id: int
    name: str
    price: float
    quantity: int
    line_total: float
    stock: int
    image_url: str


class CartOut(BaseModel):
    items: list[CartItemOut]
    subtotal: float
    item_count: int


class CouponApplyIn(BaseModel):
    code: str = Field(..., min_length=1, max_length=40)


class CouponApplyOut(BaseModel):
    code: str
    discount: float
    subtotal: float
    total: float
    message: str


class OrderCreateIn(BaseModel):
    customer_name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    address: str = Field(..., min_length=10, max_length=500)
    coupon_code: str | None = None


class OrderItemOut(BaseModel):
    product_id: int
    product_name: str
    quantity: int
    unit_price: float
    line_total: float


class OrderOut(BaseModel):
    id: int
    customer_name: str
    email: str
    phone: str
    address: str
    coupon_code: str | None
    subtotal: float
    discount: float
    total: float
    created_at: datetime
    items: list[OrderItemOut]


class HealthOut(BaseModel):
    status: str
    service: str
