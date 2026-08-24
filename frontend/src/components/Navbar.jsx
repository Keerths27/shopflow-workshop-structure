import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <header className="navbar" data-testid="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          ShopFlow
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/products" data-testid="nav-products">
            Products
          </NavLink>
          <NavLink to="/cart" data-testid="cart-link">
            Cart
            <span className="cart-count" data-testid="cart-count">
              {cart.item_count}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
