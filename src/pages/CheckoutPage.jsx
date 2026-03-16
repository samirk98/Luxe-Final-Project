import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCreditCard,
  FiDollarSign,
  FiLock,
  FiTruck,
  FiArrowRight,
  FiShield,
} from "react-icons/fi";
import { SiBitcoin } from "react-icons/si";
import { useCart } from "../context/CartContext";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white h-12 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors";

const CheckoutPage = () => {
  const { items, subtotal, shipping, tax, total } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postal: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const paymentTabs = [
    { id: "card", label: "Credit Card", icon: FiCreditCard },
    { id: "paypal", label: "PayPal", icon: FiDollarSign },
    { id: "crypto", label: "Crypto", icon: SiBitcoin },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap gap-2 mb-6 text-sm">
        <Link to="/cart" className="text-slate-500 font-medium hover:text-primary transition-colors">
          Cart
        </Link>
        <span className="text-slate-400">/</span>
        <span className="text-slate-500 font-medium">Delivery</span>
        <span className="text-slate-400">/</span>
        <span className="text-[#1a1a2e] font-bold">Payment</span>
      </div>

      {/* Page Title */}
      <div className="mb-10">
        <h1 className="text-4xl font-black leading-tight tracking-tight text-[#1a1a2e] mb-2">
          Checkout
        </h1>
        <p className="text-slate-600 text-base">
          Complete your order to enjoy Luxe products.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* ── Left Column: Forms ── */}
        <div className="flex-1 flex flex-col gap-10">
          {/* Shipping Information */}
          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-[#1a1a2e]">
              <FiTruck className="text-primary text-2xl" />
              Shipping Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-[#1a1a2e]">
                  First Name
                </span>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={handleChange("firstName")}
                  placeholder="John"
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-[#1a1a2e]">
                  Last Name
                </span>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={handleChange("lastName")}
                  placeholder="Doe"
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2 md:col-span-2">
                <span className="text-sm font-semibold text-[#1a1a2e]">
                  Address Line 1
                </span>
                <input
                  type="text"
                  value={form.address}
                  onChange={handleChange("address")}
                  placeholder="123 Luxury Lane"
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-[#1a1a2e]">
                  City
                </span>
                <input
                  type="text"
                  value={form.city}
                  onChange={handleChange("city")}
                  placeholder="New York"
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-[#1a1a2e]">
                  Postal Code
                </span>
                <input
                  type="text"
                  value={form.postal}
                  onChange={handleChange("postal")}
                  placeholder="10001"
                  className={inputClass}
                />
              </label>
            </div>
          </section>

          {/* Payment Method */}
          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-[#1a1a2e]">
              <FiCreditCard className="text-primary text-2xl" />
              Payment Method
            </h2>

            {/* Payment Tabs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {paymentTabs.map(({ id, label, icon: Icon }) => {
                const isActive = paymentMethod === id;
                return (
                  <button
                    key={id}
                    onClick={() => setPaymentMethod(id)}
                    className={`relative cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${
                      isActive
                        ? "border-primary bg-primary/5"
                        : "border-slate-200 hover:border-primary/50"
                    }`}
                  >
                    <Icon
                      className={`text-2xl ${
                        isActive ? "text-[#1a1a2e]" : "text-slate-400"
                      }`}
                    />
                    <span className="text-sm font-bold text-[#1a1a2e]">
                      {label}
                    </span>
                    {isActive && (
                      <div className="absolute top-2 right-2 text-primary">
                        <FiShield className="text-lg fill-current" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Card Fields */}
            {paymentMethod === "card" && (
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-[#1a1a2e]">
                    Card Number
                  </span>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      value={form.cardNumber}
                      onChange={handleChange("cardNumber")}
                      className={`${inputClass} pr-12`}
                    />
                    <FiCreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                  </div>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-[#1a1a2e]">
                      Expiry Date
                    </span>
                    <input
                      type="text"
                      placeholder="MM / YY"
                      value={form.expiry}
                      onChange={handleChange("expiry")}
                      className={inputClass}
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-[#1a1a2e]">
                      CVV
                    </span>
                    <input
                      type="text"
                      placeholder="123"
                      value={form.cvv}
                      onChange={handleChange("cvv")}
                      className={inputClass}
                    />
                  </label>
                </div>
              </div>
            )}

            {paymentMethod === "paypal" && (
              <div className="p-6 border border-slate-200 rounded-xl text-center bg-white">
                <FiDollarSign className="text-4xl text-primary mx-auto mb-3" />
                <p className="text-sm text-slate-500">
                  You will be redirected to PayPal to complete payment.
                </p>
              </div>
            )}

            {paymentMethod === "crypto" && (
              <div className="p-6 border border-slate-200 rounded-xl text-center bg-white">
                <SiBitcoin className="text-4xl text-primary mx-auto mb-3" />
                <p className="text-sm text-slate-500">
                  Cryptocurrency payment via Bitcoin, Ethereum, or USDT.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* ── Right Column: Order Summary ── */}
        <div className="w-full lg:w-[380px] shrink-0">
          <div className="sticky top-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-6">
              Order Summary
            </h2>

            {/* Items */}
            <div className="flex flex-col gap-4 mb-6">
              {items.length > 0 ? (
                items.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="size-16 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-center overflow-hidden">
                      <p className="font-bold text-sm truncate text-[#1a1a2e]">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500">{item.category}</p>
                      <p className="text-sm font-bold text-primary mt-1">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400 text-center py-4">
                  No items in cart
                </p>
              )}
              {items.length > 3 && (
                <p className="text-xs text-slate-400 text-center">
                  +{items.length - 3} more items
                </p>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-slate-100 pt-6 flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-medium text-[#1a1a2e]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Shipping</span>
                <span
                  className={`font-medium ${
                    shipping === 0 ? "text-green-600" : "text-[#1a1a2e]"
                  }`}
                >
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Tax</span>
                <span className="font-medium text-[#1a1a2e]">
                  ${tax.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-3 mt-2">
                <span className="text-lg font-bold text-[#1a1a2e]">Total</span>
                <span className="text-lg font-bold text-primary">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* CTA */}
            <button className="w-full bg-primary hover:bg-primary/90 text-[#1a1a2e] font-bold py-4 rounded-xl mt-8 transition-all flex items-center justify-center gap-2 active:scale-[0.98]">
              <span>Complete Purchase</span>
              <FiArrowRight />
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-4 px-4 uppercase tracking-wider font-semibold">
              Secure Encrypted Checkout
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer Strip */}
      <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-6 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <FiShield className="text-primary text-lg" />
          <span className="font-medium text-[#1a1a2e]">
            100% Satisfaction Guaranteed
          </span>
        </div>
        <div className="flex gap-6">
          <Link to="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link to="#" className="hover:text-primary transition-colors">
            Terms of Service
          </Link>
          <Link to="#" className="hover:text-primary transition-colors">
            Help Center
          </Link>
        </div>
        <div className="flex gap-3">
          {["VISA", "MC", "AMEX"].map((card) => (
            <div
              key={card}
              className="h-6 w-10 bg-slate-200 rounded flex items-center justify-center"
            >
              <span className="text-[8px] font-bold text-slate-600">{card}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
