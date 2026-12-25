
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  ArrowLeft,
  Heart,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import "./Cart.css";

const CART_KEY = "namonest_cart";
const WISHLIST_KEY = "namonest_wishlist";

const readStorage = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const coupons = {
  WELCOME10: {
    type: "percent",
    value: 10,
    maxDiscount: 200,
    minOrder: 499,
    message: "10% discount applied successfully!",
  },
  NAMO50: {
    type: "flat",
    value: 50,
    minOrder: 499,
    message: "₹50 discount applied successfully!",
  },
};

export default function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(() => readStorage(CART_KEY));
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [couponError, setCouponError] = useState("");
  const [wishlistMessage, setWishlistMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 1),
        0
      ),
    [cart]
  );

  const totalOldPrice = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + Number(item.oldPrice || item.price || 0) *
            Number(item.quantity || 1),
        0
      ),
    [cart]
  );

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon || !coupons[appliedCoupon]) return 0;

    const coupon = coupons[appliedCoupon];

    if (subtotal < coupon.minOrder) return 0;

    if (coupon.type === "percent") {
      return Math.min(
        Math.round((subtotal * coupon.value) / 100),
        coupon.maxDiscount
      );
    }

    return coupon.value;
  }, [appliedCoupon, subtotal]);

  const deliveryCharge = subtotal === 0 || subtotal >= 999 ? 0 : 49;
  const savings = Math.max(0, totalOldPrice - subtotal);
  const total = Math.max(0, subtotal - couponDiscount + deliveryCharge);

  const updateQuantity = (id, change) => {
    setCart((previous) =>
      previous.map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(10, Number(item.quantity || 1) + change)
              ),
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart((previous) =>
      previous.filter((item) => String(item.id) !== String(id))
    );
  };

  const moveToWishlist = (product) => {
    const wishlist = readStorage(WISHLIST_KEY);

    const exists = wishlist.some(
      (item) => String(item.id) === String(product.id)
    );

    if (!exists) {
      localStorage.setItem(
        WISHLIST_KEY,
        JSON.stringify([...wishlist, product])
      );
    }

    removeItem(product.id);
    setWishlistMessage(
      exists
        ? "Product already exists in your wishlist."
        : "Product moved to wishlist."
    );

    setTimeout(() => setWishlistMessage(""), 2500);
  };

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();

    setCouponError("");
    setCouponMessage("");

    if (!code) {
      setCouponError("Please enter a coupon code.");
      return;
    }

    const coupon = coupons[code];

    if (!coupon) {
      setCouponError("Invalid coupon code.");
      return;
    }

    if (subtotal < coupon.minOrder) {
      setCouponError(
        `Minimum order value for this coupon is ${money(coupon.minOrder)}.`
      );
      return;
    }

    setAppliedCoupon(code);
    setCouponMessage(coupon.message);
    setCouponInput("");
  };

  const removeCoupon = () => {
    setAppliedCoupon("");
    setCouponMessage("");
    setCouponError("");
  };

  const handleCheckout = () => {
    if (!cart.length) return;

    navigate("/checkout", {
      state: {
        cart,
        subtotal,
        discount: couponDiscount,
        deliveryCharge,
        total,
        coupon: appliedCoupon,
      },
    });
  };

  if (!cart.length) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty-icon">
            <ShoppingBag size={42} />
          </div>

          <span className="cart-eyebrow">YOUR SHOPPING BAG</span>
          <h1>Your Cart is Empty</h1>
          <p>
            Looks like you haven't added anything to your cart yet.
            Discover something beautiful for your home.
          </p>

          <Link to="/shop" className="cart-shop-btn">
            Continue Shopping <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-container">

        <div className="cart-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Shopping Cart</span>
        </div>

        <div className="cart-heading">
          <div>
            <span className="cart-eyebrow">NAMONEST COLLECTION</span>
            <h1>Shopping Cart</h1>
            <p>
              You have {cart.length} {cart.length === 1 ? "item" : "items"} in
              your shopping bag.
            </p>
          </div>

          <div className="cart-heading-icon">
            <ShoppingBag size={25} />
          </div>
        </div>

        {wishlistMessage && (
          <div className="cart-message">{wishlistMessage}</div>
        )}

        <div className="cart-layout">

          {/* CART PRODUCTS */}
          <section className="cart-products">
            <div className="cart-products-header">
              <h2>Your Products</h2>
              <span>{cart.length} ITEMS</span>
            </div>

            {cart.map((product) => {
              const productSlug = (
                product.slug ||
                product.name ||
                ""
              )
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");

              return (
                <article className="cart-product" key={product.id}>
                  <Link
                    to={`/product/${productSlug}`}
                    className="cart-product-image"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                    />
                  </Link>

                  <div className="cart-product-details">
                    <div className="cart-product-top">
                      <div>
                        <span className="cart-product-brand">
                          {product.brand || "NAMONEST"}
                        </span>

                        <Link
                          to={`/product/${productSlug}`}
                          className="cart-product-name"
                        >
                          {product.name}
                        </Link>
                      </div>

                      <button
                        type="button"
                        className="cart-remove-mobile"
                        onClick={() => removeItem(product.id)}
                        aria-label="Remove product"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    {product.selectedSize && (
                      <p className="cart-product-size">
                        Size: {product.selectedSize}
                      </p>
                    )}

                    <div className="cart-product-bottom">
                      <div className="cart-quantity">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          disabled={Number(product.quantity || 1) <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>

                        <span>{product.quantity || 1}</span>

                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          disabled={Number(product.quantity || 1) >= 10}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="cart-product-prices">
                        <strong>
                          {money(
                            Number(product.price || 0) *
                              Number(product.quantity || 1)
                          )}
                        </strong>

                        {Number(product.oldPrice) > Number(product.price) && (
                          <del>
                            {money(
                              Number(product.oldPrice) *
                                Number(product.quantity || 1)
                            )}
                          </del>
                        )}
                      </div>
                    </div>

                    <div className="cart-product-actions">
                      <button
                        type="button"
                        onClick={() => moveToWishlist(product)}
                      >
                        <Heart size={14} /> Move to Wishlist
                      </button>

                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            <Link to="/shop" className="cart-continue-link">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </section>

          {/* ORDER SUMMARY */}
          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-coupon">
              <label htmlFor="cart-coupon">Apply Coupon Code</label>

              <div className="cart-coupon-input">
                <Tag size={17} />

                <input
                  id="cart-coupon"
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    setCouponError("");
                  }}
                  placeholder="Enter coupon code"
                />

                <button type="button" onClick={applyCoupon}>
                  Apply
                </button>
              </div>

              {couponMessage && (
                <p className="cart-coupon-success">{couponMessage}</p>
              )}

              {couponError && (
                <p className="cart-coupon-error">{couponError}</p>
              )}

              {appliedCoupon && (
                <div className="cart-applied-coupon">
                  <span>
                    <Tag size={14} /> {appliedCoupon}
                  </span>

                  <button type="button" onClick={removeCoupon}>
                    Remove
                  </button>
                </div>
              )}

              <div className="cart-coupon-suggestions">
                <span>Available offers</span>
                <p>
                  <strong>WELCOME10</strong> – 10% OFF on orders above ₹499
                </p>
                <p>
                  <strong>NAMO50</strong> – ₹50 OFF on orders above ₹499
                </p>
              </div>
            </div>

            <div className="cart-summary-lines">
              <div>
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>

              {savings > 0 && (
                <div>
                  <span>Product Savings</span>
                  <strong className="cart-saving">
                    -{money(savings)}
                  </strong>
                </div>
              )}

              <div>
                <span>Coupon Discount</span>
                <strong className="cart-saving">
                  -{money(couponDiscount)}
                </strong>
              </div>

              <div>
                <span>Delivery Charges</span>
                <strong>
                  {deliveryCharge === 0 ? (
                    <span className="cart-free">FREE</span>
                  ) : (
                    money(deliveryCharge)
                  )}
                </strong>
              </div>
            </div>

            {subtotal > 0 && subtotal < 999 && (
              <div className="cart-free-delivery">
                <Truck size={17} />
                Add {money(999 - subtotal)} more for FREE delivery.
              </div>
            )}

            <div className="cart-total">
              <span>Total Amount</span>
              <strong>{money(total)}</strong>
            </div>

            <button
              type="button"
              className="cart-checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>

            <div className="cart-secure">
              <ShieldCheck size={19} />
              <span>
                <strong>Secure Checkout</strong>
                <small>Your information is safe with us.</small>
              </span>
            </div>

            <div className="cart-payment-note">
              <span>100% Secure Shopping</span>
              <span>Easy Returns</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
