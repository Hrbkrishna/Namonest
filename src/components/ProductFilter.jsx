
import "./ProductFilter.css";

const commonFilters = [
  { key: "brands", title: "Brand" },
  { key: "ratings", title: "Customer Ratings" },
  { key: "discounts", title: "Discount" },
  { key: "availability", title: "Availability" },
];

const categoryFilters = {
  Fashion: [
    { key: "colors", title: "Color" },
    { key: "sizes", title: "Size" },
    { key: "materials", title: "Fabric" },
    { key: "genders", title: "Gender" },
  ],
  Electronics: [
    { key: "colors", title: "Color" },
    { key: "materials", title: "Specifications" },
  ],
  "Home & Kitchen": [
    { key: "colors", title: "Color" },
    { key: "materials", title: "Material" },
  ],
  "Home Decor": [
    { key: "colors", title: "Color" },
    { key: "materials", title: "Material" },
  ],
  "Beauty & Care": [
    { key: "skinTypes", title: "Skin Type" },
    { key: "materials", title: "Product Type" },
  ],
  "Health & Wellness": [
    { key: "materials", title: "Product Type" },
  ],
  Sports: [
    { key: "colors", title: "Color" },
    { key: "sizes", title: "Size" },
    { key: "materials", title: "Material" },
  ],
  "Toys & Baby": [
    { key: "ageGroups", title: "Age Group" },
    { key: "genders", title: "Gender" },
    { key: "materials", title: "Material" },
  ],
  Gifts: [
    { key: "colors", title: "Color" },
    { key: "materials", title: "Gift Type" },
  ],
};

const options = {
  brands: ["NamoNest", "Prestige", "Philips", "Home Centre", "Generic"],
  ratings: ["4", "3", "2"],
  discounts: ["10", "20", "30", "40", "50"],
  availability: ["In Stock"],
  colors: ["Black", "White", "Brown", "Green", "Pink", "Blue"],
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  materials: ["Wood", "Ceramic", "Cotton", "Metal", "Plastic"],
  genders: ["Men", "Women", "Unisex"],
  skinTypes: ["Oily", "Dry", "Combination", "Sensitive"],
  ageGroups: ["0-2 Years", "3-5 Years", "6-8 Years", "9+ Years"],
};

export default function ProductFilter({
  category,
  filters,
  setFilters,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  onClear,
  onClose,
}) {
  const selectedCategoryFilters = categoryFilters[category] || [];

  const toggleOption = (key, value) => {
    setFilters((previous) => {
      const current = previous[key] || [];
      const updated = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];

      return { ...previous, [key]: updated };
    });
  };

  const renderGroup = (key, title) => (
    <div className="shop-filter-group" key={key}>
      <h4>{title}</h4>

      {options[key]?.map((option) => {
        const checked = (filters[key] || []).includes(option);

        return (
          <label className="shop-filter-option" key={option}>
            <input
              type="checkbox"
              checked={checked}
              onChange={() => toggleOption(key, option)}
            />

            {key === "ratings" ? (
              <span>{option}★ & above</span>
            ) : key === "discounts" ? (
              <span>{option}% or more</span>
            ) : (
              <span>{option}</span>
            )}
          </label>
        );
      })}
    </div>
  );

  return (
    <aside className="shop-filter-sidebar">
      <div className="shop-filter-heading">
        <h3>Filter Products</h3>

        <button type="button" onClick={onClear}>
          Clear All
        </button>

        {onClose && (
          <button
            type="button"
            className="shop-filter-close"
            onClick={onClose}
            aria-label="Close filters"
          >
            ✕
          </button>
        )}
      </div>

      <div className="shop-filter-group">
        <h4>Price Range</h4>

        <div className="shop-price-inputs">
          <input
            type="number"
            min="0"
            placeholder="Min ₹"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <input
            type="number"
            min="0"
            placeholder="Max ₹"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {commonFilters.map(({ key, title }) => renderGroup(key, title))}

      {selectedCategoryFilters.map(({ key, title }) =>
        renderGroup(key, title)
      )}

      <button
        type="button"
        className="shop-apply-mobile"
        onClick={onClose}
      >
        Apply Filters
      </button>
    </aside>
  );
}
