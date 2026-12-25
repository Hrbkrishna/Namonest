
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";

import ProductFilter from "../components/ProductFilter";
import ProductGrid from "../components/ProductGrid";
import "./ShopPage.css";

const categories = [
  { name: "All Products", slug: "all" },
  { name: "Fashion", slug: "fashion" },
  { name: "Electronics", slug: "electronics" },
  { name: "Home & Kitchen", slug: "home-kitchen" },
  { name: "Home Decor", slug: "home-decor" },
  { name: "Beauty & Care", slug: "beauty-personal-care" },
  { name: "Health & Wellness", slug: "health-wellness" },
  { name: "Sports", slug: "sports" },
  { name: "Toys & Baby", slug: "toys-baby" },
  { name: "Gifts", slug: "gifts" },
];

const products = [
  {
    id: 1,
    name: "Ceramic Flower Vase",
    category: "Home Decor",
    price: 349,
    oldPrice: 499,
    discount: "30% OFF",
    discountValue: 30,
    rating: 4.7,
    reviews: 234,
    brand: "NamoNest",
    color: "White",
    material: "Ceramic",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500",
    inStock: true,
  },
  {
    id: 2,
    name: "Decorative Table Lamp",
    category: "Home Decor",
    price: 799,
    oldPrice: 1099,
    discount: "27% OFF",
    discountValue: 27,
    rating: 4.8,
    reviews: 186,
    brand: "Home Centre",
    color: "Brown",
    material: "Metal",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    inStock: true,
  },
  {
    id: 3,
    name: "Premium Cushion Cover",
    category: "Home Decor",
    price: 249,
    oldPrice: 399,
    discount: "38% OFF",
    discountValue: 38,
    rating: 4.6,
    reviews: 312,
    brand: "NamoNest",
    color: "Pink",
    material: "Cotton",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500",
    inStock: true,
  },
  {
    id: 4,
    name: "Minimal Wall Clock",
    category: "Home Decor",
    price: 599,
    oldPrice: 799,
    discount: "25% OFF",
    discountValue: 25,
    rating: 4.7,
    reviews: 154,
    brand: "Generic",
    color: "Brown",
    material: "Wood",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500",
    inStock: true,
  },
  {
    id: 5,
    name: "Wooden Serving Tray",
    category: "Home & Kitchen",
    price: 399,
    oldPrice: 599,
    discount: "33% OFF",
    discountValue: 33,
    rating: 4.8,
    reviews: 278,
    brand: "NamoNest",
    color: "Brown",
    material: "Wood",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500",
    inStock: true,
  },
  {
    id: 6,
    name: "Luxury Scented Candle",
    category: "Home Decor",
    price: 299,
    oldPrice: 449,
    discount: "33% OFF",
    discountValue: 33,
    rating: 4.5,
    reviews: 421,
    brand: "Generic",
    color: "White",
    material: "Ceramic",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500",
    inStock: true,
  },
  {
    id: 7,
    name: "Indoor Decorative Plant",
    category: "Home Decor",
    price: 199,
    oldPrice: 299,
    discount: "33% OFF",
    discountValue: 33,
    rating: 4.7,
    reviews: 198,
    brand: "NamoNest",
    color: "Green",
    material: "Plastic",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
    inStock: true,
  },
  {
    id: 8,
    name: "Elegant Ceramic Mug",
    category: "Home & Kitchen",
    price: 179,
    oldPrice: 249,
    discount: "28% OFF",
    discountValue: 28,
    rating: 4.6,
    reviews: 345,
    brand: "Generic",
    color: "White",
    material: "Ceramic",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500",
    inStock: true,
  },
  {
    id: 9,
    name: "Modern Storage Basket",
    category: "Home & Kitchen",
    price: 449,
    oldPrice: 599,
    discount: "25% OFF",
    discountValue: 25,
    rating: 4.8,
    reviews: 167,
    brand: "Home Centre",
    color: "Brown",
    material: "Cotton",
    image: "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=500",
    inStock: true,
  },
  {
    id: 10,
    name: "Premium Gift Box",
    category: "Gifts",
    price: 499,
    oldPrice: 699,
    discount: "29% OFF",
    discountValue: 29,
    rating: 4.9,
    reviews: 289,
    brand: "NamoNest",
    color: "Pink",
    material: "Wood",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500",
    inStock: true,
  },
];

const emptyFilters = {
  brands: [],
  ratings: [],
  discounts: [],
  availability: [],
  colors: [],
  sizes: [],
  materials: [],
  genders: [],
  skinTypes: [],
  ageGroups: [],
};

const slugify = (value) =>
  value.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function ShopPage() {
  const { category: categoryParam } = useParams();

  const [filters, setFilters] = useState(emptyFilters);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const activeCategory =
    categories.find((item) => item.slug === categoryParam) ||
    categories[0];

  const categoryName = activeCategory.name;

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      if (categoryParam && categoryParam !== "all") {
        if (slugify(product.category) !== categoryParam) return false;
      }

      if (product.price <= 0 || !product.inStock) return false;

      if (minPrice !== "" && product.price < Number(minPrice)) return false;
      if (maxPrice !== "" && product.price > Number(maxPrice)) return false;

      if (filters.brands.length && !filters.brands.includes(product.brand)) return false;
      if (filters.ratings.length && !filters.ratings.some((rating) => product.rating >= Number(rating))) return false;
      if (filters.discounts.length && !filters.discounts.some((discount) => product.discountValue >= Number(discount))) return false;
      if (filters.colors.length && !filters.colors.includes(product.color)) return false;
      if (filters.materials.length && !filters.materials.includes(product.material)) return false;

      if (filters.availability.length && !product.inStock) return false;

      return true;
    });

    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sortBy === "discount") result.sort((a, b) => b.discountValue - a.discountValue);
    if (sortBy === "newest") result.sort((a, b) => b.id - a.id);

    return result;
  }, [categoryParam, filters, minPrice, maxPrice, sortBy]);

  const clearFilters = () => {
    setFilters(emptyFilters);
    setMinPrice("");
    setMaxPrice("");
  };

  const activeFilterCount =
    Object.values(filters).reduce((count, values) => count + values.length, 0) +
    (minPrice !== "" ? 1 : 0) +
    (maxPrice !== "" ? 1 : 0);

  return (
    <main className="shop-page">
      <div className="shop-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Shop</span>
        {categoryParam && categoryParam !== "all" && (
          <>
            <span>/</span>
            <span>{categoryName}</span>
          </>
        )}
      </div>

      <header className="shop-page-header">
        <div>
          <span className="shop-eyebrow">EXPLORE NAMONEST</span>
          <h1>{categoryName === "All Products" ? "Shop All Products" : categoryName}</h1>
          <p>Discover thoughtfully selected products for your everyday life.</p>
        </div>
      </header>

      <div className="shop-category-tabs">
        {categories.map((category) => (
          <Link
            key={category.slug}
            to={category.slug === "all" ? "/shop" : `/shop/${category.slug}`}
            className={
              category.slug === (categoryParam || "all") ? "active" : ""
            }
          >
            {category.name}
          </Link>
        ))}
      </div>

      <div className="shop-toolbar">
        <span>{filteredProducts.length} Products</span>

        <div className="shop-toolbar-actions">
          <button
            type="button"
            className="shop-mobile-filter-button"
            onClick={() => setMobileFilterOpen(true)}
          >
            <SlidersHorizontal size={16} />
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>

          <label className="shop-sort">
            Sort By
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
              <option value="discount">Discount: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="shop-layout">
        <div className={`shop-filter-wrap ${mobileFilterOpen ? "open" : ""}`}>
          <ProductFilter
            category={categoryName}
            filters={filters}
            setFilters={setFilters}
            minPrice={minPrice}
            maxPrice={maxPrice}
            setMinPrice={setMinPrice}
            setMaxPrice={setMaxPrice}
            onClear={clearFilters}
            onClose={() => setMobileFilterOpen(false)}
          />
        </div>

        {mobileFilterOpen && (
          <button
            type="button"
            className="shop-filter-backdrop"
            aria-label="Close filters"
            onClick={() => setMobileFilterOpen(false)}
          />
        )}

        <section className="shop-results">
          {activeFilterCount > 0 && (
            <div className="shop-active-filters">
              <span>Active Filters:</span>
              {Object.entries(filters).flatMap(([key, values]) =>
                values.map((value) => (
                  <button
                    type="button"
                    key={`${key}-${value}`}
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        [key]: prev[key].filter((item) => item !== value),
                      }))
                    }
                  >
                    {value} ×
                  </button>
                ))
              )}
              <button type="button" onClick={clearFilters}>Clear All</button>
            </div>
          )}

          <ProductGrid products={filteredProducts} />
        </section>
      </div>
    </main>
  );
}
