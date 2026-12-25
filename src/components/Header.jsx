
import { Link, NavLink } from "react-router-dom";
import {
  Search,
  UserRound,
  Heart,
  ShoppingCart,
  MapPin,
  Menu,
} from "lucide-react";
import "./Header.css";

const navItems = [
  ["Home", "/"],
  ["Fashion", "/shop/fashion"],
  ["Electronics", "/shop/electronics"],
  ["Home & Kitchen", "/shop/home-kitchen"],
  ["Home Decor", "/shop/home-decor"],
  ["Beauty & Personal Care", "/shop/beauty-personal-care"],
  ["Gifts", "/shop/gifts"],
  ["Health & Wellness", "/shop/health-wellness"],
  ["Sports", "/shop/sports"],
  ["Toys & Baby", "/shop/toys-baby"],
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <span>Free Delivery on Orders Above ₹499</span>
          <span>Easy 7 Days Returns</span>
          <span>100% Secure Payments</span>
          <span>Cash on Delivery Available</span>
        </div>
      </div>

      <div className="container header-main">
        <Link className="brand-logo" to="/" aria-label="NamoNest home">
          <img
            src="https://res.cloudinary.com/p57nf4xa/image/upload/v1798136788/NamoNest_Eco_Logo.svg"
            alt="NamoNest"
          />
        </Link>

        <button className="location-button" type="button">
          <MapPin size={18} />
          <span>
            Deliver to
            <br />
            <strong>New Delhi 110077</strong>
          </span>
        </button>

        <form
          className="header-search"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            type="search"
            placeholder="Search for products, brands and more..."
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search">
            <Search size={19} />
          </button>
        </form>

        <div className="header-actions">
          <Link to="/login">
            <UserRound />
            <span>Login / Account</span>
          </Link>

          <Link to="/wishlist">
            <Heart />
            <span>Wishlist</span>
          </Link>

          <Link to="/cart">
            <ShoppingCart />
            <span>Cart</span>
          </Link>
        </div>
      </div>

      <nav className="category-nav">
        <div className="container nav-inner">
          <Link className="all-categories" to="/shop">
            <Menu size={17} />
            All Categories
          </Link>

          <div className="nav-links">
            {navItems.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
              >
                {label}
              </NavLink>
            ))}

            <NavLink to="/shop">More</NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
