
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Award,
} from "lucide-react";

import "./BestSeller.css";

const bestSellerProducts = [
  {
    id: 1,
    name: "Premium Wooden Wall Shelf",
    price: 599,
    oldPrice: 899,
    discount: "33% OFF",
    rating: "4.8",
    reviews: 324,
    image:
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500",
  },
  {
    id: 2,
    name: "Elegant Table Lamp",
    price: 749,
    oldPrice: 999,
    discount: "25% OFF",
    rating: "4.7",
    reviews: 218,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
  },
  {
    id: 3,
    name: "Decorative Ceramic Vase",
    price: 399,
    oldPrice: 599,
    discount: "33% OFF",
    rating: "4.9",
    reviews: 456,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500",
  },
  {
    id: 4,
    name: "Soft Premium Cushion",
    price: 299,
    oldPrice: 449,
    discount: "33% OFF",
    rating: "4.6",
    reviews: 189,
    image:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500",
  },
  {
    id: 5,
    name: "Modern Home Planter",
    price: 249,
    oldPrice: 399,
    discount: "38% OFF",
    rating: "4.8",
    reviews: 512,
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
  {
    id: 6,
    name: "Luxury Scented Candle",
    price: 349,
    oldPrice: 499,
    discount: "30% OFF",
    rating: "4.7",
    reviews: 275,
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500",
  },
  {
    id: 7,
    name: "Wooden Serving Tray",
    price: 449,
    oldPrice: 649,
    discount: "31% OFF",
    rating: "4.8",
    reviews: 341,
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500",
  },
  {
    id: 8,
    name: "Premium Ceramic Coffee Mug",
    price: 199,
    oldPrice: 299,
    discount: "33% OFF",
    rating: "4.7",
    reviews: 623,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500",
  },
  {
    id: 9,
    name: "Decorative Storage Basket",
    price: 399,
    oldPrice: 549,
    discount: "27% OFF",
    rating: "4.6",
    reviews: 167,
    image:
      "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=500",
  },
  {
    id: 10,
    name: "Elegant Gift Hamper",
    price: 699,
    oldPrice: 999,
    discount: "30% OFF",
    rating: "4.9",
    reviews: 398,
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500",
  },
];

export default function BestSeller() {
  const sliderRef = useRef(null);
  const pauseRef = useRef(false);

  const moveSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".bestseller-card");
    if (!card) return;

    const gap =
      parseFloat(getComputedStyle(slider).columnGap) || 12;

    const distance = card.offsetWidth + gap;

    if (direction === "next") {
      if (
        slider.scrollLeft + slider.clientWidth >=
        slider.scrollWidth - 10
      ) {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        slider.scrollBy({
          left: distance,
          behavior: "smooth",
        });
      }
    } else {
      if (slider.scrollLeft <= 5) {
        slider.scrollTo({
          left: slider.scrollWidth,
          behavior: "smooth",
        });
      } else {
        slider.scrollBy({
          left: -distance,
          behavior: "smooth",
        });
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (!pauseRef.current) {
        moveSlider("next");
      }
    }, 3200);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bestseller-section">
      <div className="bestseller-container">

        {/* HEADER */}
        <div className="bestseller-header">
          <div className="bestseller-heading">
            <span className="bestseller-subtitle">
              CUSTOMER MOST LOVED
            </span>

            <h2>
              Best <span>Sellers</span>
            </h2>

            <p>
              Our most popular picks, loved by customers.
            </p>
          </div>

          <div className="bestseller-actions">
            <button
              type="button"
              className="bestseller-arrow"
              onClick={() => moveSlider("prev")}
              aria-label="Previous products"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              className="bestseller-arrow"
              onClick={() => moveSlider("next")}
              aria-label="Next products"
            >
              <ChevronRight size={19} />
            </button>

            {/* VIEW ALL - SHOP PAGE */}
            <Link
              to="/shop"
              className="bestseller-view-all"
            >
              View All <span>↗</span>
            </Link>
          </div>
        </div>

        {/* PRODUCT SLIDER */}
        <div
          className="bestseller-slider"
          ref={sliderRef}
          onMouseEnter={() => (pauseRef.current = true)}
          onMouseLeave={() => (pauseRef.current = false)}
          onTouchStart={() => (pauseRef.current = true)}
          onTouchEnd={() => (pauseRef.current = false)}
        >
          {bestSellerProducts.map((product, index) => (
            <article
              className="bestseller-card"
              key={product.id}
            >
              <div className="bestseller-image-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

                <span className="bestseller-discount">
                  {product.discount}
                </span>

                {index < 3 && (
                  <span className="bestseller-tag">
                    <Award size={11} />
                    TOP PICK
                  </span>
                )}

                <button
                  type="button"
                  className="bestseller-wishlist"
                  aria-label={`Add ${product.name} to wishlist`}
                  onClick={(e) =>
                    e.currentTarget.classList.toggle("active")
                  }
                >
                  <Heart size={16} />
                </button>
              </div>

              <div className="bestseller-product-info">
                <div className="bestseller-rating">
                  <span>★</span>
                  <strong>{product.rating}</strong>
                  <small>({product.reviews})</small>
                </div>

                <h3 title={product.name}>
                  {product.name}
                </h3>

                <div className="bestseller-price">
                  <strong>₹{product.price}</strong>
                  <del>₹{product.oldPrice}</del>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM INFO */}
        <div className="bestseller-bottom">
          <span>Best selling products at NamoNest</span>
          <span>TOP CUSTOMER CHOICES</span>
        </div>

      </div>
    </section>
  );
}
