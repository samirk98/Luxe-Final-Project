import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingBag,
  FiLock,
  FiCreditCard,
  FiChevronRight,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";

const CartPage = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    itemCount,
    subtotal,
    shipping,
    tax,
    total,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const navigate = useNavigate();

  /* ── Empty state ── */
  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiShoppingBag className="text-3xl text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-2">
          Your cart is empty
        </h2>
        <p className="text-slate-500 mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-[#1a1a2e] font-bold rounded-xl hover:bg-primary/90 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-6 text-sm">
        <Link to="/" className="text-slate-500 hover:text-primary font-medium transition-colors">
          Home
        </Link>
        <FiChevronRight className="text-slate-400 text-xs" />
        <span className="text-[#1a1a2e] font-bold">Shopping Cart</span>
      </nav>

      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-4xl font-black leading-tight tracking-tight text-[#1a1a2e]">
          Your Cart
        </h1>
        <p className="text-slate-500 mt-1">
          {itemCount} item{itemCount !== 1 ? "s" : ""} currently in your basket
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ── Cart Items ── */}
        <div className="flex-1 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center gap-6"
            >
              {/* Product Image */}
              <Link to={`/product/${item.id}`} className="shrink-0">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>

              {/* Info */}
              <div className="flex flex-1 flex-col w-full">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <Link to={`/product/${item.id}`}>
                      <h3 className="text-lg font-bold text-[#1a1a2e] hover:text-primary transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-slate-500 text-sm mt-0.5">
                      Category: {item.category}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors shrink-0 p-1"
                  >
                    <FiTrash2 />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[#1a1a2e] hover:bg-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <FiMinus className="text-sm" />
                    </button>
                    <span className="text-base font-bold w-6 text-center text-[#1a1a2e]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[#1a1a2e] hover:bg-primary transition-colors"
                    >
                      <FiPlus className="text-sm" />
                    </button>
                  </div>

                  {/* Item Total */}
                  <p className="text-xl font-black text-[#1a1a2e]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Order Summary ── */}
        <div className="lg:w-96 shrink-0">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 sticky top-24">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-6">
              Order Summary
            </h2>

            {/* Price Breakdown */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Estimated Shipping</span>
                <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-between">
                <span className="text-lg font-bold text-[#1a1a2e]">Total</span>
                <span className="text-2xl font-black text-[#1a1a2e]">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[#1a1a2e] mb-2">
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <button className="px-4 py-2 bg-slate-200 rounded-lg text-sm font-bold hover:bg-slate-300 transition-colors text-[#1a1a2e]">
                  Apply
                </button>
              </div>
            </div>

            {/* Checkout Button */}
            <Link
              to="/checkout"
              className="w-full bg-primary hover:bg-primary/90 text-[#1a1a2e] font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <FiLock />
              Checkout Now
            </Link>

            {/* Trust Badges */}
            <div className="mt-6 flex flex-col items-center gap-3">
              <div className="flex items-center gap-4 opacity-50">
                <FiCreditCard className="text-2xl" />
                <FiShoppingBag className="text-2xl" />
                <FiLock className="text-2xl" />
              </div>
              <p className="text-[11px] text-slate-400 text-center">
                Secure SSL Encrypted Checkout. Free returns within 30 days of
                purchase.
              </p>
            </div>

            {/* Continue Shopping */}
            <Link
              to="/products"
              className="mt-4 w-full flex items-center justify-center text-sm text-slate-500 hover:text-primary transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
