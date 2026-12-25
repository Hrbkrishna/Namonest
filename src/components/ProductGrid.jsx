
import { useState } from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import "./CollectionSection/Trending.css";
import "./ProductGrid.css";

const getSlug = (name = "") =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const getWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem("namonest_wishlist")) || [];
  } catch {
    return [];
  }
};

export default function ProductGrid({ products = [] }) {
  const [wishlist, setWishlist] = useState(getWishlist);

  const toggleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();

    const exists = wishlist.some(
      (item) => String(item.id) === String(product.id)
    );

    const updated = exists
      ? wishlist.filter(
          (item) => String(item.id) !== String(product.id)
        )
      : [...wishlist, product];

    setWishlist(updated);
    localStorage.setItem("namonest_wishlist", JSON.stringify(updated));
  };

  if (!products.length) {
    return (
      <div className="shop-empty">
        <h3>No products found</h3>
        <p>Try changing or clearing your filters.</p>
      </div>
    );
  }

  return (
    <div className="shop-product-grid">
      {products.map((product) => {
        const isWishlisted = wishlist.some(
          (item) => String(item.id) === String(product.id)
        );

        const slug = getSlug(product.slug || product.name);

        return (
          <article
            className="trending-card shop-product-card"
            key={product.id}
          >
            <div className="trending-image-wrap">
              <Link
                to={`/product/${slug}`}
                className="shop-product-image-link"
                aria-label={`View ${product.name}`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />
              </Link>

              {product.discount && (
                <span className="trending-discount">
                  {product.discount}
                </span>
              )}

              <button
                type="button"
                className={`trending-wishlist ${
                  isWishlisted ? "active" : ""
                }`}
                aria-label={
                  isWishlisted
                    ? `Remove ${product.name} from wishlist`
                    : `Add ${product.name} to wishlist`
                }
                aria-pressed={isWishlisted}
                onClick={(e) => toggleWishlist(e, product)}
              >
                <Heart
                  size={16}
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </button>
            </div>

            <div className="trending-product-info">
              <div className="trending-rating">
                <span>★</span>
                <strong>{product.rating || "4.5"}</strong>
                <small>({product.reviews || 0})</small>
              </div>

              <Link
                to={`/product/${slug}`}
                className="shop-product-title-link"
              >
                <h3 title={product.name}>{product.name}</h3>
              </Link>

              <div className="trending-price">
                <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>

                {product.oldPrice > product.price && (
                  <del>
                    ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                  </del>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
