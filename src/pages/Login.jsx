import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  return (
    <section className="container inner-page">
      <div className="page-breadcrumb"><Link to="/">Home</Link> / Login / Create Account</div>
      <div className="page-heading"><div><span className="eyebrow">NamoNest</span><h1>Login / Create Account</h1></div></div>
      <div className="page-content-placeholder">
        <div className="placeholder-icon">✦</div>
        <h2>Login / Create Account content area</h2>
        <p>Is page ka actual content, API integration aur functionality aap apne project ke hisaab se add kar sakte hain.</p>
        <Link className="primary-button" to="/">Back to Home</Link>
      </div>
    </section>
  );
}
