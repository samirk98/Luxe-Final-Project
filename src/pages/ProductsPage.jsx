import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FiGrid,
  FiMonitor,
  FiHeadphones,
  FiHome,
  FiWatch,
  FiChevronLeft,
  FiChevronRight,
  FiFilter,
  FiChevronDown,
} from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/data";

const iconMap = {
  grid: FiGrid,
  monitor: FiMonitor,
  headphones: FiHeadphones,
  home: FiHome,
  watch: FiWatch,
};

const ITEMS_PER_PAGE = 6;

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [minRating, setMinRating] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOpen, setSortOpen] = useState(false);

  const sortLabels = {
    featured: "Featured",
    newest: "Newest",
    "price-low": "Price: Low to High",
    "price-high": "Price: High to Low",
    rating: "Top Rated",
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (activeCategory !== "All Products") {
      result = result.filter((p) => p.category === activeCategory);
    }
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }
    return result;
  }, [activeCategory, sortBy, priceRange, minRating]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const renderStars = (count) =>
    Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={i < count ? "#f2d00d" : "none"}
        stroke={i < count ? "#f2d00d" : "#cbd5e1"}
        strokeWidth="1.5"
        className="w-3.5 h-3.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
        />
      </svg>
    ));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6 text-slate-500">
        <Link to="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
        <Link to="/products" className="hover:text-primary transition-colors">
          Electronics
        </Link>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
        <span className="text-[#1a1a2e] font-medium">{activeCategory}</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 shrink-0 space-y-8">
          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-[#1a1a2e]">
              <FiFilter className="text-primary" />
              Filters
            </h3>
            <div className="space-y-1">
              {categories.map((cat) => {
                const Icon = iconMap[cat.icon] || FiGrid;
                const isActive = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setActiveCategory(cat.name);
                      setCurrentPage(1);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-[#1a1a2e] font-semibold"
                        : "hover:bg-primary/10 text-[#1a1a2e]"
                    }`}
                  >
                    <Icon className="text-base shrink-0" />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div className="pt-4 border-t border-primary/10">
            <h4 className="font-bold text-sm mb-4 text-[#1a1a2e]">Price Range</h4>
            <div className="space-y-3">
              <input
                type="range"
                min={0}
                max={2000}
                value={priceRange[1]}
                onChange={(e) => {
                  setPriceRange([0, Number(e.target.value)]);
                  setCurrentPage(1);
                }}
                className="w-full accent-primary bg-primary/20 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between items-center text-xs font-medium text-[#1a1a2e]">
                <span>$0</span>
                <span>${priceRange[1].toLocaleString()}+</span>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="pt-4 border-t border-primary/10">
            <h4 className="font-bold text-sm mb-4 text-[#1a1a2e]">Rating</h4>
            <div className="space-y-2">
              {[
                { label: "4 & Up", value: 4 },
                { label: "3 & Up", value: 3 },
              ].map((r) => (
                <label
                  key={r.value}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={minRating === r.value}
                    onChange={() => {
                      setMinRating(minRating === r.value ? 0 : r.value);
                      setCurrentPage(1);
                    }}
                    className="rounded border-primary/30 text-primary focus:ring-primary bg-transparent accent-primary"
                  />
                  <span className="text-sm flex items-center gap-1 text-[#1a1a2e]">
                    {r.value}{" "}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f2d00d" className="w-3.5 h-3.5">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>{" "}
                    & Up
                  </span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Feed */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-black tracking-tight mb-1 text-[#1a1a2e]">
                Our Products
              </h1>
              <p className="text-slate-500 text-sm">
                Discover {filtered.length} premium items curated for you
              </p>
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex shrink-0 items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 text-sm font-bold hover:bg-primary/20 transition-all text-[#1a1a2e]"
              >
                Sort by: {sortLabels[sortBy]}
                <FiChevronDown
                  className={`transition-transform ${sortOpen ? "rotate-180" : ""}`}
                />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-primary/20 rounded-xl shadow-lg z-20 overflow-hidden">
                  {Object.entries(sortLabels).map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => {
                        setSortBy(val);
                        setSortOpen(false);
                        setCurrentPage(1);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        sortBy === val
                          ? "bg-primary text-[#1a1a2e] font-semibold"
                          : "hover:bg-primary/10 text-[#1a1a2e]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Grid */}
          {paginated.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginated.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-slate-500">
              <p className="text-lg font-medium">No products found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="size-10 rounded-lg flex items-center justify-center border border-primary/20 hover:bg-primary/10 transition-colors text-[#1a1a2e] disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <FiChevronLeft />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`size-10 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === page
                      ? "bg-primary text-[#1a1a2e] font-bold"
                      : "border border-primary/20 hover:bg-primary/10 text-[#1a1a2e]"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="size-10 rounded-lg flex items-center justify-center border border-primary/20 hover:bg-primary/10 transition-colors text-[#1a1a2e] disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <FiChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
