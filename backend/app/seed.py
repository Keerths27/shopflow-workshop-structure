from datetime import datetime

from sqlalchemy.orm import Session

from app.models import Coupon, Product, User

GUEST_EMAIL = "guest@shopflow.local"

PRODUCTS = [
    {
        "name": "Sony WH-1000XM5 Wireless Headphones",
        "description": "Industry-leading noise cancellation, 30-hour battery life, and a lightweight fit for daily commutes and long flights.",
        "category": "Electronics",
        "price": 29990,
        "stock": 15,
        "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    },
    {
        "name": "Apple AirPods Pro (2nd Generation)",
        "description": "Active Noise Cancellation, Adaptive Audio, and MagSafe charging case. Ready for iPhone and Mac.",
        "category": "Electronics",
        "price": 24900,
        "stock": 20,
        "image_url": "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80",
    },
    {
        "name": "Samsung 27-inch Odyssey Monitor",
        "description": "QHD 144Hz gaming monitor with thin bezels. Suitable for work, design, and casual gaming.",
        "category": "Electronics",
        "price": 18499,
        "stock": 8,
        "image_url": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    },
    {
        "name": "boAt Airdopes 141 TWS Earbuds",
        "description": "42 hours of playback, IPX4 sweat resistance, and a compact charging case for everyday use.",
        "category": "Electronics",
        "price": 1299,
        "stock": 50,
        "image_url": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    },
    {
        "name": "Levi's 511 Slim Fit Jeans",
        "description": "Classic mid-rise slim jeans in dark indigo. Stretch denim that works for campus and weekends.",
        "category": "Fashion",
        "price": 3499,
        "stock": 25,
        "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    },
    {
        "name": "Nike Revolution 7 Running Shoes",
        "description": "Soft foam midsole and breathable mesh upper. Built for daily runs and gym sessions.",
        "category": "Fashion",
        "price": 4295,
        "stock": 18,
        "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    },
    {
        "name": "Allen Solly Cotton Casual Shirt",
        "description": "Regular-fit cotton shirt with a soft finish. Easy to pair with jeans or chinos.",
        "category": "Fashion",
        "price": 1799,
        "stock": 30,
        "image_url": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
    },
    {
        "name": "Prestige PIC 20 Induction Cooktop",
        "description": "1200W induction cooktop with Indian menu presets and a crystal glass top that is easy to clean.",
        "category": "Home",
        "price": 2499,
        "stock": 12,
        "image_url": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    },
    {
        "name": "Philips Air Fryer HD9200",
        "description": "Rapid Air technology for fried snacks with little oil. 4.1L basket fits a family portion of fries.",
        "category": "Home",
        "price": 7995,
        "stock": 10,
        "image_url": "https://images.unsplash.com/photo-1585515320310-259814713e98?w=800&q=80",
    },
    {
        "name": "Urban Ladder Teak Study Desk",
        "description": "Solid wood study desk with a drawer and cable hole. Compact enough for a hostel or bedroom.",
        "category": "Home",
        "price": 8990,
        "stock": 6,
        "image_url": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
    },
    {
        "name": "Fossil Grant Chronograph Watch",
        "description": "Stainless steel chronograph with a leather strap. Water resistant to 50 metres.",
        "category": "Accessories",
        "price": 9995,
        "stock": 14,
        "image_url": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80",
    },
    {
        "name": "Wildcraft 30L Laptop Backpack",
        "description": "Padded 15.6-inch laptop sleeve, rain cover, and multiple organiser pockets for college or office.",
        "category": "Accessories",
        "price": 1899,
        "stock": 40,
        "image_url": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    },
    {
        "name": "Ray-Ban Aviator Classic Sunglasses",
        "description": "Gold-tone metal frame with green classic lenses. A daily wear pair with UV protection.",
        "category": "Accessories",
        "price": 6490,
        "stock": 9,
        "image_url": "https://images.unsplash.com/photo-1511499767150-a48a237f0088?w=800&q=80",
    },
    {
        "name": "Anker 20000mAh Power Bank",
        "description": "Dual USB output and 22.5W fast charging. Charges a phone several times on a long travel day.",
        "category": "Accessories",
        "price": 2799,
        "stock": 22,
        "image_url": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
    },
]

COUPONS = [
    {
        "code": "WELCOME20",
        "discount_type": "percent",
        "discount_value": 20,
        "min_order_value": 500,
        "max_discount": 300,
        "is_active": True,
        "expires_at": datetime(2027, 12, 31),
    },
    {
        "code": "STUDENT10",
        "discount_type": "percent",
        "discount_value": 10,
        "min_order_value": 500,
        "max_discount": 200,
        "is_active": True,
        "expires_at": datetime(2027, 12, 31),
    },
    {
        "code": "FLAT100",
        "discount_type": "fixed",
        "discount_value": 100,
        "min_order_value": 1000,
        "max_discount": None,
        "is_active": True,
        "expires_at": datetime(2027, 12, 31),
    },
    {
        "code": "EXPIRED10",
        "discount_type": "percent",
        "discount_value": 10,
        "min_order_value": 0,
        "max_discount": 100,
        "is_active": True,
        "expires_at": datetime(2024, 1, 1),
    },
]


def seed_database(db: Session) -> None:
    """Insert guest user, products, and coupons only when the tables are empty."""
    if db.query(User).count() == 0:
        db.add(User(name="Guest Shopper", email=GUEST_EMAIL))

    if db.query(Product).count() == 0:
        db.add_all([Product(**item) for item in PRODUCTS])

    if db.query(Coupon).count() == 0:
        db.add_all([Coupon(**item) for item in COUPONS])

    db.commit()
