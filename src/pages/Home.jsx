
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Trending from "../components/CollectionSection/Trending";
import BestSeller from "../components/CollectionSection/BestSeller";
import NewArrival from "../components/CollectionSection/NewArrival";
import BrandCarousel from "../components/BrandCarousel";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Truck,
  RefreshCw,
  ShieldCheck,
  Headphones,
  Shirt,
  Monitor,
  ChefHat,
  Sofa,
  Droplets,
  Activity,
  Dumbbell,
  Baby,
} from "lucide-react";

import "./Home.css";

const banners = [
  {
    image:
      "https://res.cloudinary.com/p57nf4xa/image/upload/v1798137238/Minimalist_Beige_Living_Room_Retreat.png",
    eyebrow: "NAMONEST HOME COLLECTION",
    title: "Refresh Your Space with",
    highlight: "Elegant Room Decor",
    description: "Wall Art | Lighting | Plants | Showpieces & More",
    button: "Shop Room Decor",
    link: "/shop/home-decor",
  },
  {
    image:
      "https://res.cloudinary.com/p57nf4xa/image/upload/v1798138499/Warmly_Wrapped_Gift_Table.png",
    eyebrow: "MAKE EVERY MOMENT SPECIAL",
    title: "Make Every Moment",
    highlight: "Extra Special",
    description:
      "Birthday | Anniversary | Wedding | Personalized Gifts",
    button: "Explore Gifts",
    link: "/shop/gifts",
  },
  {
    image:
      "https://res.cloudinary.com/p57nf4xa/image/upload/v1798138448/Warm_Family_Lifestyle_Studio_Portrait.png",
    eyebrow: "DISCOVER YOUR STYLE",
    title: "Style for Every",
    highlight: "Generation",
    description: "Men | Women | Kids | Everyday Fashion & More",
    button: "Shop Fashion",
    link: "/shop/fashion",
  },
];

const categories = [
  { name: "Fashion", slug: "fashion", icon: Shirt },
  { name: "Electronics", slug: "electronics", icon: Monitor },
  { name: "Home & Kitchen", slug: "home-kitchen", icon: ChefHat },
  { name: "Home Decor", slug: "home-decor", icon: Sofa },
  {
    name: "Beauty & Personal Care",
    slug: "beauty-personal-care",
    icon: Droplets,
  },
  {
    name: "Health & Wellness",
    slug: "health-wellness",
    icon: Activity,
  },
  { name: "Sports", slug: "sports", icon: Dumbbell },
  { name: "Toys & Baby", slug: "toys-baby", icon: Baby },
  { name: "Gifts", slug: "gifts", icon: Gift },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % banners.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + banners.length) % banners.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="home-page">

      {/* HERO SLIDER */}
      <section className="container home-hero">
        <div className="hero-slider">
          {banners.map((banner, index) => (
            <div
              className={`hero-slide ${
                activeSlide === index ? "active" : ""
              }`}
              key={index}
              aria-hidden={activeSlide !== index}
            >
              <img
                src={banner.image}
                alt={banner.highlight}
                className="hero-background"
              />

              <div className="hero-overlay" />

              {activeSlide === index && (
                <div className="hero-content">
                  <span className="eyebrow">
                    {banner.eyebrow}
                  </span>

                  <h1>
                    {banner.title}
                    <em>{banner.highlight}</em>
                  </h1>

                  <p>{banner.description}</p>

                  <Link
                    className="primary-button"
                    to={banner.link}
                  >
                    {banner.button}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              )}
            </div>
          ))}

          <button
            type="button"
            className="hero-arrow hero-prev"
            onClick={previousSlide}
            aria-label="Previous banner"
          >
            <ChevronLeft size={25} />
          </button>

          <button
            type="button"
            className="hero-arrow hero-next"
            onClick={nextSlide}
            aria-label="Next banner"
          >
            <ChevronRight size={25} />
          </button>

          <div className="hero-dots">
            {banners.map((banner, index) => (
              <button
                type="button"
                key={index}
                className={activeSlide === index ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to banner ${index + 1}`}
                aria-current={
                  activeSlide === index ? "true" : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE STRIP */}
      <section className="container service-strip">
        <div>
          <Truck />
          <span>
            <strong>Free Delivery</strong>
            <small>On Orders Above ₹499</small>
          </span>
        </div>

        <div>
          <RefreshCw />
          <span>
            <strong>Easy Returns</strong>
            <small>7 Days Return</small>
          </span>
        </div>

        <div>
          <ShieldCheck />
          <span>
            <strong>Secure Payment</strong>
            <small>100% Safe & Secure</small>
          </span>
        </div>

        <div>
          <Headphones />
          <span>
            <strong>Customer Support</strong>
            <small>Always Here for You</small>
          </span>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="container home-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              EXPLORE OUR COLLECTION
            </span>
            <h2>Shop by Category</h2>
          </div>

          <Link to="/shop">
            View All Categories <ArrowRight size={16} />
          </Link>
        </div>

        <div className="category-grid">
          {categories.map(({ name, slug, icon: Icon }) => (
            <Link
              to={`/shop/${slug}`}
              className="category-tile"
              key={slug}
            >
              <span className="category-icon">
                <Icon size={30} strokeWidth={1.5} />
              </span>

              <strong>{name}</strong>
            </Link>
          ))}
        </div>
      </section>

      {/* NEW ARRIVAL PRODUCTS */}
      <NewArrival />

      {/* TRENDING PRODUCTS */}
      <Trending />

      {/* BEST SELLER PRODUCTS */}
      <BestSeller />

      {/* GIFT BANNER */}
      <section className="container gift-banner">
        <div className="gift-banner-content">
          <span className="gift-label">
            <Gift size={15} strokeWidth={1.8} />
            MAKE EVERY MOMENT SPECIAL
          </span>

          <h2>Make Gifting More Special</h2>

          <p>
            Thoughtful Gifts for Every Celebration
          </p>

          <div className="gift-tags">
            <span>Birthday</span>
            <span>Anniversary</span>
            <span>Wedding</span>
            <span>Personalized</span>
          </div>

          <Link to="/shop/gifts" className="gift-shop-btn">
            Explore Gifts
            <ArrowRight size={16} strokeWidth={2} />
          </Link>
        </div>
      </section>

      {/* PROMOTIONAL BANNERS */}
      <section className="container promo-grid">
        <Link
          to="/shop/home-decor"
          className="promo-card promo-home"
        >
          <div className="promo-content">
            <strong>Home & Living</strong>
            <span>Up to 60% Off</span>
            <b>
              Shop Now <ArrowRight size={14} />
            </b>
          </div>
        </Link>

        <Link
          to="/shop/beauty-personal-care"
          className="promo-card promo-beauty"
        >
          <div className="promo-content">
            <strong>Beauty & Personal Care</strong>
            <span>Up to 50% Off</span>
            <b>
              Shop Now <ArrowRight size={14} />
            </b>
          </div>
        </Link>

        <Link
          to="/shop/electronics"
          className="promo-card promo-electronics"
        >
          <div className="promo-content">
            <strong>Electronics Deals</strong>
            <span>Up to 45% Off</span>
            <b>
              Shop Now <ArrowRight size={14} />
            </b>
          </div>
        </Link>
      </section>

      {/* TOP BRANDS */}
      <section className="container home-section brand-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              SHOP YOUR FAVOURITES
            </span>
            <h2>Top Brands on NamoNest</h2>
          </div>

          <Link to="/shop">
            View All Brands <ArrowRight size={16} />
          </Link>
        </div>

        <BrandCarousel />
      </section>

    </main>
  );
}
