
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  MapPin,
  Pencil,
  ShieldCheck,
  LockKeyhole,
  CheckCircle2,
  ArrowLeft,
  PackageCheck,
  Tag,
  Truck,
} from "lucide-react";
import "./OrderSummary.css";

const CHECKOUT_KEY = "namonest_checkout";
const ORDERS_KEY = "namonest_orders";

const formatPrice = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const readCheckout = () => {
  try {
    return JSON.parse(localStorage.getItem(CHECKOUT_KEY)) || {};
  } catch {
    return {};
  }
};

const OrderSummary = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const checkout = useMemo(
    () => location.state || readCheckout(),
    [location.state]
  );

  const customer = checkout.customer || {};
  const pricing = checkout.pricing || {};

  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  const subtotal = Number(pricing.subtotal || 0);
  const productSavings = Number(pricing.productSavings || 0);
  const couponDiscount = Number(pricing.couponDiscount || 0);
  const deliveryCharge = Number(pricing.deliveryCharge || 0);

  const total =
    pricing.total !== undefined && pricing.total !== null
      ? Number(pricing.total)
      : Math.max(0, subtotal - couponDiscount + deliveryCharge);

  const fullAddress = [
    customer.house,
    customer.street,
    customer.landmark,
    customer.city,
    customer.state,
    customer.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  const handlePlaceOrder = () => {
    setError("");

    if (!customer.fullName || !customer.mobile || !fullAddress) {
      setError("Delivery address nahi mila. Please address select karein.");
      return;
    }

    if (total <= 0) {
      setError("Order amount valid nahi hai. Please checkout dobara karein.");
      return;
    }

    setPlacingOrder(true);

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem(ORDERS_KEY) || "[]"
      );

      const order = {
        orderId: `NM${Date.now()}`,
        customer,
        pricing: {
          subtotal,
          productSavings,
          couponDiscount,
          deliveryCharge,
          total,
          coupon: pricing.coupon || "",
        },
        paymentMethod: "cod",
        paymentStatus: "pending",
        orderStatus: "placed",
        createdAt: new Date().toISOString(),
        items: checkout.items || [],
      };

      localStorage.setItem(
        ORDERS_KEY,
        JSON.stringify([order, ...existingOrders])
      );

      localStorage.removeItem("namonest_cart");
      localStorage.removeItem(CHECKOUT_KEY);

      navigate("/orders", {
        replace: true,
        state: {
          orderPlaced: true,
          order,
        },
      });
    } catch (err) {
      console.error("Order placement error:", err);
      setError("Order place nahi ho paya. Please dobara try karein.");
      setPlacingOrder(false);
    }
  };

  if (!customer.fullName || !customer.mobile || !pricing) {
    return (
      <div className="order-summary-empty">
        <div className="os-empty-icon">
          <PackageCheck size={38} />
        </div>

        <h2>Order details not found</h2>
        <p>Please checkout page se dobara continue karein.</p>

        <button onClick={() => navigate("/checkout")}>
          Go to Checkout
        </button>
      </div>
    );
  }

  return (
    <main className="order-summary-page">
      <div className="order-summary-container">

        {/* Breadcrumb */}
        <div className="os-breadcrumb">
          <span onClick={() => navigate("/cart")}>Cart</span>
          <span className="os-breadcrumb-separator">/</span>
          <span onClick={() => navigate("/checkout")}>Checkout</span>
          <span className="os-breadcrumb-separator">/</span>
          <strong>Order Summary</strong>
        </div>

        {/* Page Heading */}
        <div className="os-heading">
          <div className="os-heading-content">
            <span className="os-eyebrow">FINAL STEP</span>
            <h1>Order Summary</h1>
            <p>
              Review your delivery address and final payable amount.
            </p>
          </div>

          <div className="os-secure-label">
            <ShieldCheck size={18} />
            <span>Secure Checkout</span>
          </div>
        </div>

        <div className="os-layout">

          {/* Left Column */}
          <div className="os-main-column">

            {/* Delivery Address */}
            <section className="os-card">
              <div className="os-card-heading">
                <div className="os-heading-left">
                  <span className="os-icon">
                    <MapPin size={20} />
                  </span>

                  <div>
                    <h2>Delivery Address</h2>
                    <p>Confirm your delivery details</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="os-edit-btn"
                  onClick={() => navigate("/checkout")}
                >
                  <Pencil size={15} />
                  <span>Edit</span>
                </button>
              </div>

              <div className="os-address">
                <div className="os-address-top">
                  <strong>{customer.fullName}</strong>
                  <span>{customer.addressType || "Home"}</span>
                </div>

                <p>{fullAddress}</p>

                <div className="os-contact-details">
                  <span>
                    <strong>Mobile:</strong> +91 {customer.mobile}
                  </span>

                  {customer.email && (
                    <span>
                      <strong>Email:</strong> {customer.email}
                    </span>
                  )}
                </div>
              </div>
            </section>

            {/* Delivery Information */}
            <section className="os-delivery-card">
              <div className="os-delivery-icon">
                <Truck size={21} />
              </div>

              <div>
                <h3>Delivery Information</h3>
                <p>
                  Your order will be delivered to the address mentioned above.
                  Please ensure your contact number is reachable.
                </p>
              </div>
            </section>

            {/* Security */}
            <div className="os-trust-row">
              <div>
                <ShieldCheck size={20} />
                <span>Safe & Secure Checkout</span>
              </div>

              <div>
                <LockKeyhole size={19} />
                <span>Your information is protected</span>
              </div>
            </div>
          </div>

          {/* Right Column - Price Details */}
          <aside className="os-price-card">
            <div className="os-price-header">
              <h2>Price Details</h2>
              <p>Your final payment breakdown</p>
            </div>

            <div className="os-price-lines">
              <div className="os-price-row">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              {productSavings > 0 && (
                <div className="os-price-row os-saving-line">
                  <span>Product Savings</span>
                  <strong>- {formatPrice(productSavings)}</strong>
                </div>
              )}

              {couponDiscount > 0 && (
                <div className="os-price-row os-saving-line">
                  <span>Coupon Discount</span>
                  <strong>- {formatPrice(couponDiscount)}</strong>
                </div>
              )}

              <div className="os-price-row">
                <span>Delivery Charges</span>
                <strong>
                  {deliveryCharge === 0
                    ? "FREE"
                    : formatPrice(deliveryCharge)}
                </strong>
              </div>

              {pricing.coupon && (
                <div className="os-applied-coupon">
                  <Tag size={15} />
                  <span>{pricing.coupon} coupon applied</span>
                  <CheckCircle2 size={15} />
                </div>
              )}
            </div>

            <div className="os-total-row">
              <div>
                <strong>Total Amount</strong>
                <small>Inclusive of applicable charges</small>
              </div>

              <strong>{formatPrice(total)}</strong>
            </div>

            <div className="os-payable-note">
              <ShieldCheck size={17} />
              <span>Final amount payable for your order</span>
            </div>

            {error && (
              <div className="os-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="button"
              className="os-place-order-btn"
              onClick={handlePlaceOrder}
              disabled={placingOrder}
            >
              {placingOrder ? "Placing Order..." : "Place Order"}
              {!placingOrder && <CheckCircle2 size={19} />}
            </button>

            <div className="os-secure-bottom">
              <LockKeyhole size={15} />
              <span>Your checkout is protected and secure.</span>
            </div>

            <button
              type="button"
              className="os-back-btn"
              onClick={() => navigate("/checkout")}
            >
              <ArrowLeft size={16} />
              Back to Address
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default OrderSummary;
