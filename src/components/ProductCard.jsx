import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

// Badge style mapping
const getBadgeStyle = (badgeColor) => {
  if (badgeColor === "bg-primary") return { bg: "#f2d00d", text: "#1a1a2e" };
  if (badgeColor === "bg-danger") return { bg: "#ef4444", text: "#ffffff" };
  if (badgeColor === "bg-success") return { bg: "#22c55e", text: "#ffffff" };
  if (badgeColor === "bg-dark") return { bg: "#1a1a2e", text: "#f2d00d" };
  return { bg: "#1a1a2e", text: "#ffffff" };
};

const StarIcon = ({ filled }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? "#f2d00d" : "none"}
    stroke={filled ? "#f2d00d" : "#cbd5e1"}
    strokeWidth="1.5"
    className="w-3.5 h-3.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
    />
  </svg>
);

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);
  const badge = getBadgeStyle(product.badgeColor);

  return (
    <div className="group bg-white border border-primary/10 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all flex flex-col">
      {/* Image */}
      <div className="aspect-square bg-slate-100 relative overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </Link>

        {/* Badge */}
        {product.badge && (
          <span
            className="absolute top-3 left-3 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider"
            style={{ backgroundColor: badge.bg, color: badge.text }}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 right-3 size-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-slate-900 hover:text-red-500 transition-colors"
        >
          {wishlisted ? (
            <FaHeart className="text-red-500 text-sm" />
          ) : (
            <FiHeart className="text-slate-700 text-sm" />
          )}
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Name & Price */}
        <div className="flex justify-between items-start mb-2 gap-2">
          <Link to={`/product/${product.id}`} className="flex-1 min-w-0">
            <h3 className="font-bold text-lg leading-tight text-[#1a1a2e] group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="text-right shrink-0">
            <span
              className="font-black text-xl"
              style={{ color: product.originalPrice ? "#ef4444" : "#1a1a2e" }}
            >
              ${product.price}
            </span>
            {product.originalPrice && (
              <p className="text-[10px] line-through text-slate-400">
                ${product.originalPrice}
              </p>
            )}
          </div>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: 5 }, (_, i) => (
            <StarIcon key={i} filled={i < Math.round(product.rating)} />
          ))}
          <span className="text-xs text-slate-500 ml-1">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Add to Cart */}
        <button
          onClick={() => addToCart(product)}
          className="mt-auto w-full py-2.5 bg-primary hover:bg-primary/90 text-[#1a1a2e] font-bold rounded-lg flex items-center justify-center gap-2 transition-all"
        >
          <FiShoppingCart className="text-sm" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
