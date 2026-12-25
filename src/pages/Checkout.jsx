
import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  MapPin,
  User,
  Phone,
  Mail,
  Home,
  BriefcaseBusiness,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Truck,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import "./Checkout.css";

const CART_KEY = "namonest_cart";
const ADDRESS_KEY = "namonest_addresses";

const readStorage = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const emptyAddress = {
  fullName: "",
  mobile: "",
  email: "",
  pincode: "",
  house: "",
  street: "",
  landmark: "",
  city: "",
  state: "",
  addressType: "Home",
};

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const passedState = location.state || {};

  const items = useMemo(() => {
    if (Array.isArray(passedState.cart) && passedState.cart.length) {
      return passedState.cart;
    }

    if (passedState.product) {
      return [passedState.product];
    }

    return readStorage(CART_KEY);
  }, [passedState]);

  const [addresses, setAddresses] = useState(() =>
    readStorage(ADDRESS_KEY)
  );

  const [selectedAddressId, setSelectedAddressId] = useState(
    () => readStorage(ADDRESS_KEY)[0]?.id || ""
  );

  const [form, setForm] = useState(emptyAddress);
  const [formErrors, setFormErrors] = useState({});
  const [formMode, setFormMode] = useState("hidden");
  const [editingId, setEditingId] = useState(null);
  const [addressMessage, setAddressMessage] = useState("");

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + Number(item.price || 0) * Number(item.quantity || 1),
        0
      ),
    [items]
  );

  const oldTotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum +
          Number(item.oldPrice || item.price || 0) *
            Number(item.quantity || 1),
        0
      ),
    [items]
  );

  const productSavings = Math.max(0, oldTotal - subtotal);
  const coupon = passedState.coupon || "";
  const couponDiscount = Number(passedState.discount || 0);

  const deliveryCharge =
    passedState.deliveryCharge !== undefined
      ? Number(passedState.deliveryCharge)
      : subtotal >= 999 || subtotal === 0
        ? 0
        : 49;

  const total = Math.max(
    0,
    Number(
      passedState.total ??
        subtotal - couponDiscount + deliveryCharge
    )
  );

  const selectedAddress = addresses.find(
    (address) => String(address.id) === String(selectedAddressId)
  );

  const updateAddresses = (nextAddresses) => {
    setAddresses(nextAddresses);
    localStorage.setItem(ADDRESS_KEY, JSON.stringify(nextAddresses));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    let nextValue = value;

    if (name === "mobile" || name === "pincode") {
      nextValue = value.replace(/\D/g, "");
      nextValue =
        name === "mobile"
          ? nextValue.slice(0, 10)
          : nextValue.slice(0, 6);
    }

    setForm((previous) => ({
      ...previous,
      [name]: nextValue,
    }));

    if (formErrors[name]) {
      setFormErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }
  };

  const validateAddress = () => {
    const errors = {};

    if (!form.fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    }

    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      errors.mobile = "Enter a valid 10-digit mobile number.";
    }

    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      errors.email = "Enter a valid email address.";
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      errors.pincode = "Enter a valid 6-digit PIN code.";
    }

    if (!form.house.trim()) {
      errors.house = "Enter your house or flat number.";
    }

    if (!form.street.trim()) {
      errors.street = "Enter your street or area.";
    }

    if (!form.city.trim()) {
      errors.city = "Please enter your city.";
    }

    if (!form.state.trim()) {
      errors.state = "Please enter your state.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const openNewAddress = () => {
    setForm(emptyAddress);
    setEditingId(null);
    setFormErrors({});
    setFormMode("new");
    setAddressMessage("");
  };

  const openEditAddress = (address) => {
    setForm({
      ...emptyAddress,
      ...address,
    });
    setEditingId(address.id);
    setFormErrors({});
    setFormMode("edit");
    setAddressMessage("");
  };

  const saveAddress = (event) => {
    event.preventDefault();

    if (!validateAddress()) return;

    if (formMode === "edit") {
      const updated = addresses.map((address) =>
        String(address.id) === String(editingId)
          ? { ...form, id: editingId }
          : address
      );

      updateAddresses(updated);
      setSelectedAddressId(editingId);
      setAddressMessage("Address updated successfully.");
    } else {
      const newAddress = {
        ...form,
        id: `address_${Date.now()}`,
      };

      updateAddresses([...addresses, newAddress]);
      setSelectedAddressId(newAddress.id);
      setAddressMessage("New address saved successfully.");
    }

    setFormMode("hidden");
    setEditingId(null);
  };

  const deleteAddress = (id) => {
    const updated = addresses.filter(
      (address) => String(address.id) !== String(id)
    );

    updateAddresses(updated);

    if (String(selectedAddressId) === String(id)) {
      setSelectedAddressId(updated[0]?.id || "");
    }

    setAddressMessage("Address removed.");
  };

  const handleContinue = () => {
    if (!items.length) return;

    if (!selectedAddress) {
      setAddressMessage("Please select or save a delivery address.");
      return;
    }

    const checkoutData = {
      items,
      customer: selectedAddress,
      pricing: {
        subtotal,
        productSavings,
        coupon,
        couponDiscount,
        deliveryCharge,
        total,
      },
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "namonest_checkout",
      JSON.stringify(checkoutData)
    );

    navigate("/payment", {
      state: checkoutData,
    });
  };

  if (!items.length) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <ShoppingBag size={42} />
          <h1>Your cart is empty</h1>
          <p>Please add products before proceeding to checkout.</p>
          <Link to="/shop" className="checkout-primary-btn">
            Continue Shopping <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/cart">Cart</Link>
          <span>/</span>
          <span>Checkout</span>
        </div>

        <header className="checkout-heading">
          <div>
            <span className="checkout-eyebrow">NAMONEST COLLECTION</span>
            <h1>Checkout</h1>
            <p>Choose your delivery address and confirm your order.</p>
          </div>

          <div className="checkout-heading-icon">
            <MapPin size={25} />
          </div>
        </header>

        <div className="checkout-layout">
          <div className="checkout-form-column">

            {/* SAVED ADDRESSES */}
            <section className="checkout-card">
              <div className="checkout-section-heading checkout-address-heading">
                <div className="checkout-section-icon">
                  <MapPin size={19} />
                </div>

                <div>
                  <h2>Delivery Address</h2>
                  <p>Select where you want your order delivered.</p>
                </div>

                <button
                  type="button"
                  className="checkout-add-address"
                  onClick={openNewAddress}
                >
                  <Plus size={16} /> Add New Address
                </button>
              </div>

              {addressMessage && (
                <div className="checkout-address-message">
                  <CheckCircle2 size={16} />
                  {addressMessage}
                </div>
              )}

              {addresses.length > 0 ? (
                <div className="checkout-saved-addresses">
                  {addresses.map((address) => (
                    <div
                      className={`checkout-saved-address ${
                        String(selectedAddressId) === String(address.id)
                          ? "selected"
                          : ""
                      }`}
                      key={address.id}
                    >
                      <label className="checkout-address-select">
                        <input
                          type="radio"
                          name="deliveryAddress"
                          checked={
                            String(selectedAddressId) ===
                            String(address.id)
                          }
                          onChange={() =>
                            setSelectedAddressId(address.id)
                          }
                        />

                        <span className="checkout-custom-radio"></span>

                        <div className="checkout-saved-address-content">
                          <div className="checkout-saved-address-title">
                            <strong>{address.fullName}</strong>
                            <span className="checkout-address-tag">
                              {address.addressType}
                            </span>
                          </div>

                          <p>
                            {address.house}, {address.street}
                            {address.landmark
                              ? `, ${address.landmark}`
                              : ""}
                          </p>

                          <p>
                            {address.city}, {address.state} -{" "}
                            {address.pincode}
                          </p>

                          <p className="checkout-saved-contact">
                            +91 {address.mobile} · {address.email}
                          </p>
                        </div>
                      </label>

                      <div className="checkout-address-actions">
                        <button
                          type="button"
                          onClick={() => openEditAddress(address)}
                        >
                          <Pencil size={14} /> Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteAddress(address.id)}
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="checkout-no-address">
                  <MapPin size={30} />
                  <strong>No saved address yet</strong>
                  <p>Add your delivery address to continue.</p>
                  <button
                    type="button"
                    onClick={openNewAddress}
                  >
                    <Plus size={16} /> Add Your First Address
                  </button>
                </div>
              )}

              {/* NEW / EDIT ADDRESS FORM */}
              {formMode !== "hidden" && (
                <form
                  className="checkout-address-form"
                  onSubmit={saveAddress}
                  noValidate
                >
                  <div className="checkout-address-form-heading">
                    <div>
                      <h3>
                        {formMode === "edit"
                          ? "Edit Address"
                          : "Add New Address"}
                      </h3>
                      <p>Enter your delivery details below.</p>
                    </div>

                    <button
                      type="button"
                      className="checkout-close-form"
                      onClick={() => {
                        setFormMode("hidden");
                        setEditingId(null);
                        setFormErrors({});
                      }}
                    >
                      ×
                    </button>
                  </div>

                  <div className="checkout-address-types">
                    <button
                      type="button"
                      className={
                        form.addressType === "Home"
                          ? "checkout-address-type active"
                          : "checkout-address-type"
                      }
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          addressType: "Home",
                        }))
                      }
                    >
                      <Home size={17} /> Home
                    </button>

                    <button
                      type="button"
                      className={
                        form.addressType === "Office"
                          ? "checkout-address-type active"
                          : "checkout-address-type"
                      }
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          addressType: "Office",
                        }))
                      }
                    >
                      <BriefcaseBusiness size={17} /> Office
                    </button>
                  </div>

                  <div className="checkout-fields">
                    <div className="checkout-field full">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        id="fullName"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        autoComplete="name"
                      />
                      {formErrors.fullName && (
                        <small className="field-error">
                          {formErrors.fullName}
                        </small>
                      )}
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="mobile">Mobile Number *</label>
                      <div className="checkout-input-icon">
                        <Phone size={16} />
                        <span>+91</span>
                        <input
                          id="mobile"
                          name="mobile"
                          type="tel"
                          inputMode="numeric"
                          value={form.mobile}
                          onChange={handleChange}
                          placeholder="10-digit number"
                          autoComplete="tel-national"
                        />
                      </div>
                      {formErrors.mobile && (
                        <small className="field-error">
                          {formErrors.mobile}
                        </small>
                      )}
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="email">Email Address *</label>
                      <div className="checkout-input-icon">
                        <Mail size={16} />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="example@email.com"
                          autoComplete="email"
                        />
                      </div>
                      {formErrors.email && (
                        <small className="field-error">
                          {formErrors.email}
                        </small>
                      )}
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="pincode">PIN Code *</label>
                      <input
                        id="pincode"
                        name="pincode"
                        inputMode="numeric"
                        value={form.pincode}
                        onChange={handleChange}
                        placeholder="6-digit PIN code"
                        autoComplete="postal-code"
                      />
                      {formErrors.pincode && (
                        <small className="field-error">
                          {formErrors.pincode}
                        </small>
                      )}
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="house">
                        Flat / House / Building *
                      </label>
                      <input
                        id="house"
                        name="house"
                        value={form.house}
                        onChange={handleChange}
                        placeholder="House or flat number"
                        autoComplete="address-line1"
                      />
                      {formErrors.house && (
                        <small className="field-error">
                          {formErrors.house}
                        </small>
                      )}
                    </div>

                    <div className="checkout-field full">
                      <label htmlFor="street">
                        Street / Area / Locality *
                      </label>
                      <input
                        id="street"
                        name="street"
                        value={form.street}
                        onChange={handleChange}
                        placeholder="Street, area or locality"
                        autoComplete="address-line2"
                      />
                      {formErrors.street && (
                        <small className="field-error">
                          {formErrors.street}
                        </small>
                      )}
                    </div>

                    <div className="checkout-field full">
                      <label htmlFor="landmark">
                        Landmark (Optional)
                      </label>
                      <input
                        id="landmark"
                        name="landmark"
                        value={form.landmark}
                        onChange={handleChange}
                        placeholder="Nearby landmark"
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="city">City *</label>
                      <input
                        id="city"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        placeholder="Enter city"
                        autoComplete="address-level2"
                      />
                      {formErrors.city && (
                        <small className="field-error">
                          {formErrors.city}
                        </small>
                      )}
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="state">State *</label>
                      <input
                        id="state"
                        name="state"
                        value={form.state}
                        onChange={handleChange}
                        placeholder="Enter state"
                        autoComplete="address-level1"
                      />
                      {formErrors.state && (
                        <small className="field-error">
                          {formErrors.state}
                        </small>
                      )}
                    </div>
                  </div>

                  <div className="checkout-address-form-actions">
                    <button
                      type="button"
                      className="checkout-cancel-address"
                      onClick={() => {
                        setFormMode("hidden");
                        setEditingId(null);
                        setFormErrors({});
                      }}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="checkout-save-address"
                    >
                      <CheckCircle2 size={16} />
                      {formMode === "edit"
                        ? "Update Address"
                        : "Save Address"}
                    </button>
                  </div>
                </form>
              )}
            </section>

            <div className="checkout-back-link">
              <Link to="/cart">
                <ArrowLeft size={16} /> Back to Cart
              </Link>
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="checkout-summary">
            <h2>Order Summary</h2>
            <p className="checkout-summary-subtitle">
              Review your items before payment.
            </p>

            <div className="checkout-summary-products">
              {items.map((item, index) => (
                <div
                  className="checkout-summary-product"
                  key={`${item.id || item.name}-${index}`}
                >
                  <div className="checkout-summary-image">
                    <img
                      src={item.image}
                      alt={item.name || "Product"}
                    />
                    <span>{item.quantity || 1}</span>
                  </div>

                  <div className="checkout-summary-product-info">
                    <strong>{item.name || "Product"}</strong>
                    {item.selectedSize && (
                      <small>Size: {item.selectedSize}</small>
                    )}
                    <b>
                      {money(
                        Number(item.price || 0) *
                          Number(item.quantity || 1)
                      )}
                    </b>
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-summary-lines">
              <div>
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>

              {productSavings > 0 && (
                <div>
                  <span>Product Savings</span>
                  <strong className="checkout-green">
                    -{money(productSavings)}
                  </strong>
                </div>
              )}

              {coupon && (
                <div>
                  <span>Coupon ({coupon})</span>
                  <strong className="checkout-green">
                    -{money(couponDiscount)}
                  </strong>
                </div>
              )}

              <div>
                <span>Delivery Charges</span>
                <strong>
                  {deliveryCharge === 0 ? (
                    <span className="checkout-green">FREE</span>
                  ) : (
                    money(deliveryCharge)
                  )}
                </strong>
              </div>
            </div>

            <div className="checkout-summary-total">
              <span>Total Payable</span>
              <strong>{money(total)}</strong>
            </div>

            <button
              type="button"
              className="checkout-primary-btn"
              onClick={handleContinue}
              disabled={!selectedAddress}
            >
              Continue to Payment <ArrowRight size={18} />
            </button>

            {!selectedAddress && (
              <p className="checkout-select-address-hint">
                Select or save a delivery address to continue.
              </p>
            )}

            <div className="checkout-security">
              <ShieldCheck size={19} />
              <div>
                <strong>Safe & Secure Checkout</strong>
                <small>Your details are protected.</small>
              </div>
            </div>

            <div className="checkout-delivery-note">
              <Truck size={17} />
              <span>Delivery details will be used for this order.</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
