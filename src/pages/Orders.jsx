import { Link } from "react-router-dom";
import "./Orders.css";

export default function Orders() {
  return (
    <section className="container inner-page">
      <div className="page-breadcrumb"><Link to="/">Home</Link> / My Orders</div>
      <div className="page-heading"><div><span className="eyebrow">NamoNest</span><h1>My Orders</h1></div></div>
      <div className="page-content-placeholder">
        <div className="placeholder-icon">✦</div>
        <h2>My Orders content area</h2>
        <p>Is page ka actual content, API integration aur functionality aap apne project ke hisaab se add kar sakte hain.</p>
        <Link className="primary-button" to="/">Back to Home</Link>
      </div>
    </section>
  );
}
