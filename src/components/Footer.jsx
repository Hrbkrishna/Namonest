import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-newsletter">
        <div className="container newsletter-inner">
          <div><Link to="/" className="footer-brand">NamoNest</Link><p>Your Everyday Lifestyle Store</p></div>
          <div className="newsletter-copy"><strong>Subscribe to our Newsletter</strong><p>Get updates on new arrivals, offers and exclusive deals.</p><form onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Enter your email address" /><button>Subscribe</button></form></div>
          <div className="social-links"><strong>Follow Us</strong><div><a href="#instagram" aria-label="Instagram"><Instagram /></a><a href="#facebook" aria-label="Facebook"><Facebook /></a><a href="#youtube" aria-label="Youtube"><Youtube /></a></div></div>
        </div>
      </div>
      <div className="container footer-columns">
        <div><h4>Shop By Category</h4><Link to="/category/fashion">Fashion</Link><Link to="/category/electronics">Electronics</Link><Link to="/category/home-kitchen">Home & Kitchen</Link><Link to="/category/home-decor">Home Decor</Link><Link to="/gifts">Gifts</Link></div>
        <div><h4>Customer Service</h4><Link to="/account">My Account</Link><Link to="/track-order">Track Your Order</Link><Link to="/orders">Orders</Link><a href="#returns">Returns & Refunds</a><a href="#contact">Contact Us</a></div>
        <div><h4>About NamoNest</h4><a href="#about">About Us</a><a href="#careers">Careers</a><a href="#terms">Terms & Conditions</a><a href="#privacy">Privacy Policy</a></div>
        <div><h4>Download Our App</h4><div className="app-store-placeholder">Google Play</div><div className="app-store-placeholder">App Store</div></div>
      </div>
      <div className="footer-bottom"><div className="container">100% Secure Payments <span>Easy 7 Day Returns</span><span>Genuine Products</span><span>Pan India Delivery</span></div></div>
    </footer>
  );
}
