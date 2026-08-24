from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import ProductListOut, ProductOut
from app.services import product_service

router = APIRouter(prefix="/api/products", tags=["Products"])


@router.get("", response_model=ProductListOut, summary="List all products")
def list_products(db: Session = Depends(get_db)):
    items = product_service.list_products(db)
    return ProductListOut(items=items, count=len(items))


@router.get("/search", response_model=ProductListOut, summary="Search products by name, description, or category")
def search_products(q: str = Query(..., min_length=1), db: Session = Depends(get_db)):
    items = product_service.search_products(db, q)
    return ProductListOut(items=items, count=len(items))


@router.get("/{product_id}", response_model=ProductOut, summary="Get one product")
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = product_service.get_product(db, product_id)
    if product is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Product not found.")
    return product
