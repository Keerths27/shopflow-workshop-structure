import { Link } from "react-router-dom";
import Products from "./Products.jsx";

export default function Home() {
  return (
    <div>
      <section className="hero" data-testid="home-hero">
        <div>
          <p className="eyebrow">University industry workshop</p>
          <h1>ShopFlow starter — products work, the rest is your job</h1>
          <p>
            Browse and search the catalogue. Cart, coupons, and checkout are left as workshop tasks.
            Look for <code>TODO STUDENT</code> in the code.
          </p>
          <Link to="/products" className="button-link" data-testid="shop-now">
            Shop products
          </Link>
        </div>
      </section>
      <Products hideTitle />
    </div>
  );
}
