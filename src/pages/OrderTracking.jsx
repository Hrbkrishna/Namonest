import { Link } from "react-router-dom";
import "./OrderTracking.css";

export default function OrderTracking() {
  return (
    <section className="container inner-page">
      <div className="page-breadcrumb"><Link to="/">Home</Link> / Track Your Order</div>
      <div className="page-heading"><div><span className="eyebrow">NamoNest</span><h1>Track Your Order</h1></div></div>
      <div className="page-content-placeholder">
        <div className="placeholder-icon">✦</div>
        <h2>Track Your Order content area</h2>
        <p>Is page ka actual content, API integration aur functionality aap apne project ke hisaab se add kar sakte hain.</p>
        <Link className="primary-button" to="/">Back to Home</Link>
      </div>
    </section>
  );
}
