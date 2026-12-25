
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Heart, Star, ShoppingCart, Zap, ChevronRight,
  Truck, ShieldCheck, RotateCcw, Plus, Minus,
  Camera, Check, ChevronDown
} from "lucide-react";
import "./ProductDetails.css";

const products = [
  {
    id: 1, name: "Ceramic Flower Vase", category: "Home Decor",
    price: 349, oldPrice: 499, rating: 4.7, reviews: 234,
    brand: "NamoNest", color: "White", material: "Ceramic",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900",
    inStock: true,
  },
  {
    id: 2, name: "Decorative Table Lamp", category: "Home Decor",
    price: 799, oldPrice: 1099, rating: 4.8, reviews: 186,
    brand: "Home Centre", color: "Brown", material: "Metal",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    inStock: true,
  },
  {
    id: 3, name: "Premium Cushion Cover", category: "Home Decor",
    price: 249, oldPrice: 399, rating: 4.6, reviews: 312,
    brand: "NamoNest", color: "Pink", material: "Cotton",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=900",
    inStock: true,
  },
  {
    id: 4, name: "Minimal Wall Clock", category: "Home Decor",
    price: 599, oldPrice: 799, rating: 4.7, reviews: 154,
    brand: "Generic", color: "Brown", material: "Wood",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=900",
    inStock: true,
  },
  {
    id: 5, name: "Wooden Serving Tray", category: "Home & Kitchen",
    price: 399, oldPrice: 599, rating: 4.8, reviews: 278,
    brand: "NamoNest", color: "Brown", material: "Wood",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=900",
    inStock: true,
  },
  {
    id: 6, name: "Luxury Scented Candle", category: "Home Decor",
    price: 299, oldPrice: 449, rating: 4.5, reviews: 421,
    brand: "Generic", color: "White", material: "Ceramic",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900",
    inStock: true,
  },
  {
    id: 7, name: "Indoor Decorative Plant", category: "Home Decor",
    price: 199, oldPrice: 299, rating: 4.7, reviews: 198,
    brand: "NamoNest", color: "Green", material: "Plastic",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900",
    inStock: true,
  },
  {
    id: 8, name: "Elegant Ceramic Mug", category: "Home & Kitchen",
    price: 179, oldPrice: 249, rating: 4.6, reviews: 345,
    brand: "Generic", color: "White", material: "Ceramic",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=900",
    inStock: true,
  },
  {
    id: 9, name: "Modern Storage Basket", category: "Home & Kitchen",
    price: 449, oldPrice: 599, rating: 4.8, reviews: 167,
    brand: "Home Centre", color: "Brown", material: "Cotton",
    image: "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=900",
    inStock: true,
  },
  {
    id: 10, name: "Premium Gift Box", category: "Gifts",
    price: 499, oldPrice: 699, rating: 4.9, reviews: 289,
    brand: "NamoNest", color: "Pink", material: "Wood",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=900",
    inStock: true,
  },
];

const slugify = (value) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const readStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const getOrderItems = (order) =>
  order?.items || order?.products || order?.cartItems || order?.orderItems || [];

const isDelivered = (order) =>
  String(order?.status || order?.orderStatus || order?.deliveryStatus || "")
    .toLowerCase()
    .replace(/[ _-]/g, "") === "delivered";

const orderContainsProduct = (order, product) => {
  const items = getOrderItems(order);
  return items.some((item) => {
    const itemId = item?.productId ?? item?.id ?? item?._id;
    const itemName = item?.name || item?.productName || item?.title;
    return (
      String(itemId) === String(product.id) ||
      (itemName && String(itemName).trim().toLowerCase() === product.name.toLowerCase())
    );
  });
};

const money = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

function ProductCard({ product }) {
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <Link
      to={`/product/${slugify(product.name)}`}
      className="pd-related-card"
    >
      <div className="pd-related-image">
        <img src={product.image} alt={product.name} />
        <span>{discount}% OFF</span>
      </div>
      <h3>{product.name}</h3>
      <div className="pd-related-price">
        <strong>{money(product.price)}</strong>
        <del>{money(product.oldPrice)}</del>
      </div>
      <small><Star size={13} fill="currentColor" /> {product.rating}</small>
    </Link>
  );
}

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => slugify(item.name) === slug);

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [wishlist, setWishlist] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [deliveredOrders, setDeliveredOrders] = useState([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewImage, setReviewImage] = useState("");
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [notice, setNotice] = useState("");

  const gallery = useMemo(() => {
    if (!product) return [];
    return [
      product.image,
      product.image.replace("w=900", "w=901"),
      product.image.replace("w=900", "w=902"),
      product.image.replace("w=900", "w=903"),
      product.image.replace("w=900", "w=904"),
    ];
  }, [product]);

  useEffect(() => {
    if (!product) return;

    const savedWishlist = readStorage("namonest_wishlist");
    setWishlist(savedWishlist);

    const orders = readStorage("namonest_orders");
    const eligibleOrders = orders.filter(
      (order) => isDelivered(order) && orderContainsProduct(order, product)
    );
    setDeliveredOrders(eligibleOrders);

    const deliveredOrderIds = eligibleOrders.map((order) => String(order.id ?? order._id ?? order.orderId));
    const savedReviews = readStorage("namonest_reviews");
    setReviews(
      savedReviews.filter((review) =>
        String(review.productId) === String(product.id) &&
        review.orderId && deliveredOrderIds.includes(String(review.orderId))
      )
    );

    const previous = readStorage("namonest_recently_viewed");
    const updated = [
      product,
      ...previous.filter((item) => item.id !== product.id),
    ].slice(0, 8);

    localStorage.setItem("namonest_recently_viewed", JSON.stringify(updated));
    setRecentlyViewed(updated.filter((item) => item.id !== product.id));
  }, [product]);

  if (!product) {
    return (
      <main className="pd-not-found">
        <h2>Product not found</h2>
        <Link to="/shop">Continue Shopping</Link>
      </main>
    );
  }

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 24);

  const addToCart = (goToCheckout = false) => {
    const cart = readStorage("namonest_cart");
    const existing = cart.find((item) => item.id === product.id);

    let updated;

    if (existing) {
      updated = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + quantity }
          : item
      );
    } else {
      updated = [
        ...cart,
        { ...product, quantity, selectedSize: "Free Size" },
      ];
    }

    localStorage.setItem("namonest_cart", JSON.stringify(updated));

    if (goToCheckout) {
      navigate("/checkout", {
        state: { buyNow: true, product: { ...product, quantity, selectedSize: "Free Size" } },
      });
    } else {
      setNotice("Product added to cart successfully!");
      setTimeout(() => setNotice(""), 2500);
    }
  };

  const toggleWishlist = () => {
    const updated = isWishlisted
      ? wishlist.filter((item) => item.id !== product.id)
      : [...wishlist, product];

    setWishlist(updated);
    localStorage.setItem("namonest_wishlist", JSON.stringify(updated));
    setNotice(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
    setTimeout(() => setNotice(""), 2500);
  };

  const submitReview = (e) => {
    e.preventDefault();

    if (!deliveredOrders.length) {
      alert("You can review this product after your order is delivered.");
      return;
    }

    if (!reviewName.trim() || !reviewText.trim()) {
      alert("Please enter your name and review.");
      return;
    }

    const allReviews = readStorage("namonest_reviews");
    const newReview = {
      id: Date.now(),
      productId: product.id,
      orderId: String(deliveredOrders[0].id ?? deliveredOrders[0]._id ?? deliveredOrders[0].orderId),
      verifiedPurchase: true,
      name: reviewName.trim(),
      text: reviewText.trim(),
      rating: reviewRating,
      image: reviewImage,
      date: new Date().toLocaleDateString("en-IN"),
    };

    const updated = [...allReviews, newReview];
    localStorage.setItem("namonest_reviews", JSON.stringify(updated));
    setReviews((prev) => [...prev, newReview]);
    setReviewName("");
    setReviewText("");
    setReviewRating(5);
    setReviewImage("");
  };

  const handleReviewImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be below 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setReviewImage(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <main className="product-details-page">
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link><ChevronRight size={14} />
        <Link to="/shop">Shop</Link><ChevronRight size={14} />
        <Link to={`/shop/${slugify(product.category)}`}>{product.category}</Link>
        <ChevronRight size={14} /><span>{product.name}</span>
      </div>

      {notice && <div className="pd-notice"><Check size={17} />{notice}</div>}

      <section className="pd-main">
        <div className="pd-gallery">
          <div className="pd-thumbnails">
            {gallery.map((image, index) => (
              <button
                key={index}
                className={activeImage === index ? "active" : ""}
                onClick={() => setActiveImage(index)}
                type="button"
              >
                <img src={image} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>

          <div className="pd-main-image">
            <img src={gallery[activeImage]} alt={product.name} />
            <span className="pd-discount-badge">{discount}% OFF</span>
          </div>
        </div>

        <div className="pd-info">
          <span className="pd-brand">{product.brand}</span>
          <h1>{product.name}</h1>

          <div className="pd-rating">
            <span><Star size={15} fill="currentColor" /> {reviews.length ? (reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length).toFixed(1) : "New"}</span>
            <button type="button" onClick={() => setActiveTab("reviews")} className="pd-rating-link">{reviews.length} Verified Reviews</button>
          </div>

          <div className="pd-pricing">
            <strong>{money(product.price)}</strong>
            <del>{money(product.oldPrice)}</del>
            <span>{discount}% OFF</span>
          </div>
          <p className="pd-tax-note">Inclusive of all taxes</p>

          <div className="pd-info-line">
            <span>Brand</span><strong>{product.brand}</strong>
          </div>
          <div className="pd-info-line">
            <span>Category</span><strong>{product.category}</strong>
          </div>

          <div className="pd-size">
            <label>Size: <strong>Free Size</strong></label>
            <button type="button" className="pd-size-option active">Free Size</button>
          </div>

          <div className="pd-quantity">
            <span>Quantity</span>
            <div>
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}><Minus size={15} /></button>
              <strong>{quantity}</strong>
              <button type="button" onClick={() => setQuantity((q) => Math.min(10, q + 1))}><Plus size={15} /></button>
            </div>
          </div>

          <div className="pd-actions">
            <button className="pd-add-cart" onClick={() => addToCart(false)}>
              <ShoppingCart size={19} /> Add to Cart
            </button>
            <button className="pd-buy-now" onClick={() => addToCart(true)}>
              <Zap size={18} /> Buy Now
            </button>
            <button
              className={`pd-wishlist ${isWishlisted ? "active" : ""}`}
              onClick={toggleWishlist}
              aria-label="Toggle wishlist"
            >
              <Heart size={21} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="pd-benefits">
            <div><Truck size={20} /><span><strong>Delivery</strong><small>Check availability at checkout</small></span></div>
            <div><ShieldCheck size={20} /><span><strong>Secure Payment</strong><small>Safe and secure checkout</small></span></div>
            <div><RotateCcw size={20} /><span><strong>Easy Returns</strong><small>Return policy applies</small></span></div>
          </div>
        </div>
      </section>

      <section className="pd-tabs-section" id="pd-reviews">
        <div className="pd-tabs" role="tablist" aria-label="Product information">
          <button type="button" role="tab" aria-selected={activeTab === "description"} className={activeTab === "description" ? "active" : ""} onClick={() => setActiveTab("description")}>Description</button>
          <button type="button" role="tab" aria-selected={activeTab === "specifications"} className={activeTab === "specifications" ? "active" : ""} onClick={() => setActiveTab("specifications")}>Specifications</button>
          <button type="button" role="tab" aria-selected={activeTab === "reviews"} className={activeTab === "reviews" ? "active" : ""} onClick={() => setActiveTab("reviews")}>Reviews ({reviews.length})</button>
        </div>

        <div className={`pd-tab-content ${activeTab === "reviews" ? "pd-reviews-tab-content" : ""}`}>
          {activeTab === "description" && (
            <>
              <h3>About this product</h3>
              <p>
                Bring style and elegance to your everyday space with the {product.name}.
                Thoughtfully selected for quality, design and everyday use.
              </p>
              <p>
                Its {product.material.toLowerCase()} finish and {product.color.toLowerCase()}
                tone make it a beautiful addition to your home or a thoughtful gift.
              </p>
            </>
          )}

          {activeTab === "specifications" && (
            <div className="pd-specifications">
              <div><span>Product Name</span><strong>{product.name}</strong></div>
              <div><span>Brand</span><strong>{product.brand}</strong></div>
              <div><span>Category</span><strong>{product.category}</strong></div>
              <div><span>Material</span><strong>{product.material}</strong></div>
              <div><span>Colour</span><strong>{product.color}</strong></div>
              <div><span>Size</span><strong>Free Size</strong></div>
              <div><span>Availability</span><strong>{product.inStock ? "In Stock" : "Out of Stock"}</strong></div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="pd-reviews-tab">
              <div className="pd-reviews-summary">
                <div>
                  <strong>{reviews.length ? (reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length).toFixed(1) : "—"}</strong>
                  <span className="pd-review-stars">
                    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill={i < (reviews.length ? Math.round(reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length) : 0) ? "currentColor" : "none"} />)}
                  </span>
                  <small>{reviews.length} verified {reviews.length === 1 ? "review" : "reviews"}</small>
                </div>
                <p>Reviews are available only from customers whose order has been delivered.</p>
              </div>

              {deliveredOrders.length > 0 ? (
                <form className="pd-review-form" onSubmit={submitReview}>
                  <h3>Write a Review</h3>
                  <label>Your Rating</label>
                  <div className="pd-star-select">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button type="button" key={star} aria-label={`${star} star`} onClick={() => setReviewRating(star)}>
                        <Star size={23} fill={star <= reviewRating ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                  <input value={reviewName} onChange={(e) => setReviewName(e.target.value)} placeholder="Your name" required />
                  <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Write your experience..." required />
                  <label className="pd-upload">
                    <Camera size={18} /> Add Photo
                    <input type="file" accept="image/*" onChange={handleReviewImage} />
                  </label>
                  {reviewImage && <img className="pd-review-preview" src={reviewImage} alt="Review preview" />}
                  <button className="pd-submit-review" type="submit">Submit Review</button>
                </form>
              ) : (
                <div className="pd-review-locked">
                  <ShieldCheck size={22} />
                  <div><strong>Review after delivery</strong><p>You can share your experience once your order for this product is marked as Delivered.</p></div>
                </div>
              )}

              <div className="pd-review-list" aria-label="Verified customer reviews">
                {reviews.length ? reviews.slice().reverse().map((review) => (
                  <article className="pd-review-item" key={review.id}>
                    <div className="pd-review-avatar">{(review.name || "C").charAt(0).toUpperCase()}</div>
                    <div className="pd-review-body">
                      <div className="pd-review-topline"><strong>{review.name}</strong><small>{review.date}</small></div>
                      <span className="pd-verified-label"><ShieldCheck size={13} /> Verified Purchase</span>
                      <div className="pd-review-stars">
                        {Array.from({ length: Number(review.rating) || 0 }, (_, i) => <Star key={i} size={14} fill="currentColor" />)}
                      </div>
                      <p>{review.text}</p>
                      {review.image && <img src={review.image} alt={`Photo uploaded by ${review.name}`} />}
                    </div>
                  </article>
                )) : <p className="pd-empty-reviews">No verified reviews yet. Reviews will appear here after a delivered customer shares their experience.</p>}
              </div>
            </div>
          )}
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="pd-product-section">
          <div className="pd-section-heading">
            <div><span>YOU MAY ALSO LIKE</span><h2>Related Products</h2></div>
            <Link to={`/shop/${slugify(product.category)}`}>View All <ChevronRight size={16} /></Link>
          </div>
          <div className="pd-related-grid">
            {relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}

      {recentlyViewed.length > 0 && (
        <section className="pd-product-section pd-recent-section">
          <div className="pd-section-heading">
            <div><span>YOUR BROWSING HISTORY</span><h2>Recently Viewed Products</h2></div>
          </div>
          <div className="pd-related-grid">
            {recentlyViewed.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </main>
  );
}
