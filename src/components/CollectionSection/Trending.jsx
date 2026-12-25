
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import "./Trending.css";

const trendingProducts = [
  {
    id: 1,
    name: "Ceramic Flower Vase",
    price: 349,
    oldPrice: 499,
    discount: "30% OFF",
    rating: "4.7",
    reviews: 234,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500",
  },
  {
    id: 2,
    name: "Decorative Table Lamp",
    price: 799,
    oldPrice: 1099,
    discount: "27% OFF",
    rating: "4.8",
    reviews: 186,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
  },
  {
    id: 3,
    name: "Premium Cushion Cover",
    price: 249,
    oldPrice: 399,
    discount: "38% OFF",
    rating: "4.6",
    reviews: 312,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500",
  },
  {
    id: 4,
    name: "Minimal Wall Clock",
    price: 599,
    oldPrice: 799,
    discount: "25% OFF",
    rating: "4.7",
    reviews: 154,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500",
  },
  {
    id: 5,
    name: "Wooden Serving Tray",
    price: 399,
    oldPrice: 599,
    discount: "33% OFF",
    rating: "4.8",
    reviews: 278,
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500",
  },
  {
    id: 6,
    name: "Luxury Scented Candle",
    price: 299,
    oldPrice: 449,
    discount: "33% OFF",
    rating: "4.5",
    reviews: 421,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500",
  },
  {
    id: 7,
    name: "Indoor Decorative Plant",
    price: 199,
    oldPrice: 299,
    discount: "33% OFF",
    rating: "4.7",
    reviews: 198,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
  {
    id: 8,
    name: "Elegant Ceramic Mug",
    price: 179,
    oldPrice: 249,
    discount: "28% OFF",
    rating: "4.6",
    reviews: 345,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500",
  },
  {
    id: 9,
    name: "Modern Storage Basket",
    price: 449,
    oldPrice: 599,
    discount: "25% OFF",
    rating: "4.8",
    reviews: 167,
    image: "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=500",
  },
  {
    id: 10,
    name: "Premium Gift Box",
    price: 499,
    oldPrice: 699,
    discount: "29% OFF",
    rating: "4.9",
    reviews: 289,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500",
  },
];

export default function Trending() {
  const sliderRef = useRef(null);
  const pauseRef = useRef(false);

  const moveSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".trending-card");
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
        slider.scrollTo({
          left: slider.scrollWidth,
          behavior: "smooth",
        });
      } else {
        slider.scrollBy({ left: -distance, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (!pauseRef.current) {
        moveSlider("next");
      }
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="trending-section">
      <div className="trending-container">

        <div className="trending-header">
          <div className="trending-heading">
            <span className="trending-subtitle">
              HANDPICKED FOR YOU
            </span>
            <h2>
              Trending <span>Products</span>
            </h2>
            <p>Discover what everyone is loving right now.</p>
          </div>

          <div className="trending-actions">
            <button
              type="button"
              className="trending-arrow"
              onClick={() => moveSlider("prev")}
              aria-label="Previous products"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              className="trending-arrow"
              onClick={() => moveSlider("next")}
              aria-label="Next products"
            >
              <ChevronRight size={19} />
            </button>

            <Link
              to="/collections/trending"
              className="trending-view-all"
            >
              View All <span>↗</span>
            </Link>
          </div>
        </div>

        <div
          className="trending-slider"
          ref={sliderRef}
          onMouseEnter={() => (pauseRef.current = true)}
          onMouseLeave={() => (pauseRef.current = false)}
          onTouchStart={() => (pauseRef.current = true)}
          onTouchEnd={() => (pauseRef.current = false)}
        >
          {trendingProducts.map((product) => (
            <article className="trending-card" key={product.id}>
              <div className="trending-image-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

                <span className="trending-discount">
                  {product.discount}
                </span>

                <button
                  type="button"
                  className="trending-wishlist"
                  aria-label={`Add ${product.name} to wishlist`}
                  onClick={(e) =>
                    e.currentTarget.classList.toggle("active")
                  }
                >
                  <Heart size={16} />
                </button>
              </div>

              <div className="trending-product-info">
                <div className="trending-rating">
                  <span>★</span>
                  <strong>{product.rating}</strong>
                  <small>({product.reviews})</small>
                </div>

                <h3 title={product.name}>{product.name}</h3>

                <div className="trending-price">
                  <strong>₹{product.price}</strong>
                  <del>₹{product.oldPrice}</del>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="trending-bottom">
          <span>Explore our most-loved collection</span>
          <span>10 HANDPICKED PRODUCTS</span>
        </div>

      </div>
    </section>
  );
}
