from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models import Product


def list_products(db: Session) -> list[Product]:
    return db.query(Product).order_by(Product.id).all()


def get_product(db: Session, product_id: int) -> Product | None:
    return db.query(Product).filter(Product.id == product_id).first()


def search_products(db: Session, query: str) -> list[Product]:
    term = f"%{query.strip().lower()}%"
    return (
        db.query(Product)
        .filter(
            func.lower(Product.name).like(term)
            | func.lower(Product.description).like(term)
            | func.lower(Product.category).like(term)
        )
        .order_by(Product.id)
        .all()
    )
