import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import "./NewArrival.css";

const newProducts = [
  {
    id: 1,
    name: "Modern Ceramic Planter",
    price: 299,
    oldPrice: 399,
    discount: "25% OFF",
    rating: "4.8",
    reviews: 124,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
  {
    id: 2,
    name: "Minimal Desk Organizer",
    price: 449,
    oldPrice: 599,
    discount: "25% OFF",
    rating: "4.7",
    reviews: 86,
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500",
  },
  {
    id: 3,
    name: "Elegant Glass Vase",
    price: 349,
    oldPrice: 499,
    discount: "30% OFF",
    rating: "4.9",
    reviews: 95,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500",
  },
  {
    id: 4,
    name: "Premium Table Lamp",
    price: 899,
    oldPrice: 1199,
    discount: "25% OFF",
    rating: "4.6",
    reviews: 73,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
  },
  {
    id: 5,
    name: "Natural Wooden Tray",
    price: 399,
    oldPrice: 549,
    discount: "27% OFF",
    rating: "4.8",
    reviews: 112,
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500",
  },
  {
    id: 6,
    name: "Decorative Candle Set",
    price: 499,
    oldPrice: 699,
    discount: "29% OFF",
    rating: "4.7",
    reviews: 91,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500",
  },
  {
    id: 7,
    name: "Soft Cotton Cushion",
    price: 279,
    oldPrice: 399,
    discount: "30% OFF",
    rating: "4.6",
    reviews: 68,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500",
  },
  {
    id: 8,
    name: "Handcrafted Coffee Mug",
    price: 199,
    oldPrice: 299,
    discount: "33% OFF",
    rating: "4.8",
    reviews: 145,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500",
  },
  {
    id: 9,
    name: "Modern Storage Basket",
    price: 399,
    oldPrice: 549,
    discount: "27% OFF",
    rating: "4.7",
    reviews: 59,
    image: "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=500",
  },
  {
    id: 10,
    name: "Premium Gift Hamper",
    price: 699,
    oldPrice: 899,
    discount: "22% OFF",
    rating: "4.9",
    reviews: 104,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500",
  },
];

const getSlug = (name = "") =>
  name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const getWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem("namonest_wishlist")) || [];
  } catch {
    return [];
  }
};

export default function NewArrival() {
  const sliderRef = useRef(null);
  const pauseRef = useRef(false);
  const [wishlist, setWishlist] = useState(getWishlist);

  const moveSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".newarrival-card");
    if (!card) return;

    const gap = parseFloat(getComputedStyle(slider).columnGap) || 12;
    const distance = card.offsetWidth + gap;

    if (direction === "next") {
      if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: distance, behavior: "smooth" });
      }
    } else {
      if (slider.scrollLeft <= 5) {
        slider.scrollTo({ left: slider.scrollWidth, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: -distance, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (!pauseRef.current) moveSlider("next");
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const toggleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();

    const exists = wishlist.some(
      (item) => String(item.id) === String(product.id)
    );

    const updated = exists
      ? wishlist.filter((item) => String(item.id) !== String(product.id))
      : [...wishlist, product];

    setWishlist(updated);
    localStorage.setItem("namonest_wishlist", JSON.stringify(updated));
  };

  return (
    <section className="newarrival-section">
      <div className="newarrival-container">
        <div className="newarrival-header">
          <div className="newarrival-heading">
            <span className="newarrival-subtitle">
              <Sparkles size={13} />
              JUST LANDED AT NAMONEST
            </span>
            <h2>New <span>Arrivals</span></h2>
            <p>Fresh finds and exciting additions to explore.</p>
          </div>

          <div className="newarrival-actions">
            <button type="button" className="newarrival-arrow" onClick={() => moveSlider("prev")} aria-label="Previous products">
              <ChevronLeft size={19} />
            </button>
            <button type="button" className="newarrival-arrow" onClick={() => moveSlider("next")} aria-label="Next products">
              <ChevronRight size={19} />
            </button>
            <Link to="/shop" className="newarrival-view-all">
              View All <span>↗</span>
            </Link>
          </div>
        </div>

        <div
          className="newarrival-slider"
          ref={sliderRef}
          onMouseEnter={() => (pauseRef.current = true)}
          onMouseLeave={() => (pauseRef.current = false)}
          onTouchStart={() => (pauseRef.current = true)}
          onTouchEnd={() => (pauseRef.current = false)}
        >
          {newProducts.map((product) => {
            const slug = getSlug(product.name);
            const isWishlisted = wishlist.some(
              (item) => String(item.id) === String(product.id)
            );

            return (
              <article className="newarrival-card" key={product.id}>
                <div className="newarrival-image-wrap">
                  <Link to={`/product/${slug}`} className="newarrival-product-link">
                    <img src={product.image} alt={product.name} loading="lazy" />
                  </Link>

                  <span className="newarrival-badge">NEW</span>
                  <span className="newarrival-discount">{product.discount}</span>

                  <button
                    type="button"
                    className={`newarrival-wishlist ${isWishlisted ? "active" : ""}`}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={isWishlisted}
                    onClick={(e) => toggleWishlist(e, product)}
                  >
                    <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                </div>

                <div className="newarrival-product-info">
                  <div className="newarrival-rating">
                    <span>★</span>
                    <strong>{product.rating}</strong>
                    <small>({product.reviews})</small>
                  </div>

                  <Link to={`/product/${slug}`} className="newarrival-title-link">
                    <h3 title={product.name}>{product.name}</h3>
                  </Link>

                  <div className="newarrival-price">
                    <strong>₹{product.price}</strong>
                    <del>₹{product.oldPrice}</del>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="newarrival-bottom">
          <span>Discover something new every day</span>
          <span>FRESH COLLECTION · 10 PRODUCTS</span>
        </div>
      </div>
    </section>
  );
}
