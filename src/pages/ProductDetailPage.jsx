import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FiHeart,
  FiShoppingCart,
  FiMinus,
  FiPlus,
  FiTruck,
  FiShield,
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { products } from "../data/data";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const StarIcon = ({ filled, half }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? "#f2d00d" : "none"}
    stroke={filled ? "#f2d00d" : "#cbd5e1"}
    strokeWidth="1.5"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
    />
  </svg>
);

const RelatedCard = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group flex flex-col gap-3">
      <div className="relative aspect-[3/4] bg-slate-100 rounded-xl overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-4 right-4 size-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-slate-900 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500"
        >
          {wishlisted ? (
            <FaHeart className="text-red-500 text-sm" />
          ) : (
            <FiHeart className="text-sm" />
          )}
        </button>
      </div>
      <div>
        <p className="text-slate-500 text-xs uppercase font-bold tracking-widest">
          {product.category}
        </p>
        <h4 className="font-bold text-[#1a1a2e]">{product.name}</h4>
        <p className="text-slate-600">${product.price}.00</p>
      </div>
    </div>
  );
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-[#1a1a2e]">Product not found</h2>
        <Link to="/products" className="text-primary mt-4 inline-block hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const thumbImages = [0, 1, 2, 3].map(
    (i) => `https://picsum.photos/seed/shop${product.id}-${i}/400/400`
  );
  const mainImage = thumbImages[selectedThumb] || product.image;

  const discount =
    product.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* ── Left: Images ── */}
        <div className="flex flex-col gap-4">
          {/* Main image */}
          <div className="w-full aspect-square bg-slate-100 rounded-xl border border-slate-100 overflow-hidden">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-4">
            {thumbImages.map((src, i) => (
              <button
                key={i}
                onClick={() => setSelectedThumb(i)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  selectedThumb === i
                    ? "border-primary"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt={`${product.name} view ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* ── Right: Details ── */}
        <div className="flex flex-col gap-6">
          {/* Breadcrumb + Title */}
          <div>
            <nav className="flex text-sm text-slate-500 mb-4 gap-2 flex-wrap">
              <Link to="/" className="hover:text-primary transition-colors">Shop</Link>
              <span>/</span>
              <Link to="/products" className="hover:text-primary transition-colors">{product.category}</Link>
              <span>/</span>
              <span className="text-primary font-medium">{product.name}</span>
            </nav>
            <h1 className="text-4xl lg:text-5xl font-black leading-tight tracking-tight text-[#1a1a2e]">
              {product.name}
            </h1>
            <p className="text-slate-500 mt-2 text-lg uppercase tracking-widest font-semibold">
              {product.category} Collection
            </p>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-4">
            <div className="flex text-primary gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} filled={i < Math.round(product.rating)} />
              ))}
            </div>
            <span className="text-slate-600 font-medium">
              {product.rating}.0 ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-4 flex-wrap">
            <span className="text-3xl font-bold text-[#1a1a2e]">
              ${product.price}.00
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  ${product.originalPrice}.00
                </span>
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div className="border-t border-b border-slate-100 py-6">
            <p className="text-slate-700 leading-relaxed">{product.description}</p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center gap-2 text-sm text-slate-600">
                <FiCheckCircle className="text-primary text-lg shrink-0" />
                Premium quality materials
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-600">
                <FiCheckCircle className="text-primary text-lg shrink-0" />
                Crafted with precision engineering
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-600">
                <FiCheckCircle className="text-primary text-lg shrink-0" />
                Backed by 2-year manufacturer warranty
              </li>
            </ul>
          </div>

          {/* Color */}
          {product.colors.length > 0 && (
            <div className="flex flex-col gap-3">
              <p className="font-bold text-[#1a1a2e]">
                Color:{" "}
                <span className="text-slate-500 font-normal">
                  {product.colors[selectedColor]}
                </span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    className={`size-10 rounded-full border-2 transition-all ${
                      selectedColor === i
                        ? "border-primary scale-110"
                        : "border-transparent hover:border-slate-300"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size */}
          {product.sizes.length > 0 && (
            <div className="flex flex-col gap-3">
              <p className="font-bold text-[#1a1a2e]">Size</p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedSize(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                      selectedSize === i
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Actions */}
          <div className="flex gap-4 mt-2 flex-wrap">
            {/* Quantity stepper */}
            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-3 hover:bg-slate-50 text-slate-600 transition-colors"
              >
                <FiMinus />
              </button>
              <span className="px-4 py-3 font-bold text-[#1a1a2e] min-w-[3rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-3 hover:bg-slate-50 text-slate-600 transition-colors"
              >
                <FiPlus />
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={() => addToCart(product, quantity)}
              className="flex-1 bg-primary text-[#1a1a2e] font-bold rounded-lg px-8 py-3 flex items-center justify-center gap-2 hover:brightness-105 transition-all"
            >
              <FiShoppingCart />
              Add to Cart
            </button>

            {/* Wishlist */}
            <button
              onClick={() => toggleWishlist(product)}
              className={`px-4 py-3 border rounded-lg transition-all ${
                wishlisted
                  ? "border-red-400 bg-red-50 text-red-500"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {wishlisted ? <FaHeart className="text-red-500" /> : <FiHeart />}
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-6 mt-2 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <FiTruck className="text-lg" />
              Free Shipping
            </div>
            <div className="flex items-center gap-2">
              <FiShield className="text-lg" />
              2 Year Warranty
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-24">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-[#1a1a2e]">Related Products</h3>
            <Link
              to="/products"
              className="text-primary font-bold flex items-center gap-1 hover:underline text-sm"
            >
              View All <FiArrowRight className="text-sm" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <RelatedCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailPage;
