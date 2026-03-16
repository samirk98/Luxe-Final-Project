import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiUser,
  FiPackage,
  FiHeart,
  FiSettings,
  FiLogOut,
  FiEdit3,
  FiTrash2,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCreditCard,
  FiBell,
  FiMoon,
  FiShield,
  FiRefreshCw,
} from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { mockOrders } from "../data/data";

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const { items: wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const user = {
    name: "Alex Johnson",
    email: "alex.j@luxeshop.com",
    phone: "+1 (555) 123-4567",
    location: "New York, USA",
    membership: "Luxe Gold Member",
    avatar: "https://picsum.photos/seed/avatar-alex/200/200",
  };

  const navItems = [
    { id: "profile", label: "Profile Details", icon: FiUser },
    { id: "orders", label: "Order History", icon: FiPackage },
    { id: "wishlist", label: "My Wishlist", icon: FiHeart },
    { id: "payment", label: "Payment Methods", icon: FiCreditCard },
    { id: "settings", label: "Settings", icon: FiSettings },
  ];

  const personalDetails = [
    { icon: FiUser, label: "Full Name", value: user.name },
    { icon: FiMail, label: "Email Address", value: user.email },
    { icon: FiPhone, label: "Phone Number", value: user.phone },
    { icon: FiMapPin, label: "Location", value: user.location },
  ];

  const recentOrders = [
    {
      image: "https://picsum.photos/seed/order1/100/100",
      name: "Luxe Performance Sneakers",
      date: "Oct 12, 2023",
      status: "Delivered",
      statusColor: "bg-green-100 text-green-800",
      price: "$189.00",
      action: "Reorder",
      actionClass: "border border-primary text-primary hover:bg-primary/10",
    },
    {
      image: "https://picsum.photos/seed/order2/100/100",
      name: "Minimalist Chronograph",
      date: "Sep 28, 2023",
      status: "In Transit",
      statusColor: "bg-blue-100 text-blue-800",
      price: "$245.00",
      action: "Track Order",
      actionClass: "border border-slate-200 text-slate-600 hover:bg-slate-50",
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-8 py-8 px-4 md:px-10">
      {/* ── Sidebar ── */}
      <aside className="w-full md:w-64 flex flex-col gap-2 shrink-0">
        {/* Avatar Card */}
        <div className="p-4 mb-4 flex flex-col items-center text-center bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="relative mb-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="size-24 rounded-full object-cover border-4 border-primary/20"
            />
            <button className="absolute bottom-0 right-0 bg-primary text-[#1a1a2e] p-1.5 rounded-full border-2 border-white flex items-center justify-center">
              <FiEdit3 className="text-sm" />
            </button>
          </div>
          <h3 className="font-bold text-lg text-[#1a1a2e]">{user.name}</h3>
          <p className="text-sm text-slate-500">{user.membership}</p>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                  isActive
                    ? "bg-primary text-[#1a1a2e] font-semibold"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="text-base shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}

          <hr className="my-2 border-slate-200" />

          <Link
            to="/auth"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 transition-colors text-sm font-medium"
          >
            <FiLogOut className="text-base shrink-0" />
            <span>Log Out</span>
          </Link>
        </nav>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col gap-8">

        {/* Profile Details */}
        {activeTab === "profile" && (
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-[#1a1a2e]">Personal Details</h2>
              <button className="text-sm font-semibold text-primary hover:underline">
                Edit All
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {personalDetails.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="size-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                    <Icon className="text-xl" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      {label}
                    </p>
                    <p className="font-medium text-[#1a1a2e]">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Order History */}
        {(activeTab === "profile" || activeTab === "orders") && (
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-[#1a1a2e]">Recent Orders</h2>
              <button className="text-sm font-semibold text-primary hover:underline">
                View All Orders
              </button>
            </div>
            <div className="divide-y divide-slate-200">
              {(activeTab === "orders" ? mockOrders : recentOrders.slice(0, 2)).length > 0 ? (
                activeTab === "orders" ? (
                  mockOrders.map((order) => (
                    <div
                      key={order.id}
                      className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-bold text-[#1a1a2e]">{order.id}</p>
                        <p className="text-sm text-slate-500 mt-0.5">
                          {order.date} · {order.items} items
                        </p>
                        <span
                          className={`mt-1 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            order.status === "Delivered"
                              ? "bg-green-100 text-green-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <p className="font-bold text-lg text-[#1a1a2e]">
                          ${order.total.toFixed(2)}
                        </p>
                        <button className="px-4 py-2 border border-primary text-primary rounded-lg text-sm font-bold hover:bg-primary/10 transition-colors">
                          {order.status === "Delivered" ? "Reorder" : "Track Order"}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  recentOrders.map((order) => (
                    <div
                      key={order.name}
                      className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="size-16 rounded bg-slate-100 overflow-hidden shrink-0">
                          <img
                            src={order.image}
                            alt={order.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-[#1a1a2e]">{order.name}</p>
                          <p className="text-sm text-slate-500">Ordered: {order.date}</p>
                          <span
                            className={`mt-1 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${order.statusColor}`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                        <p className="font-bold text-lg text-[#1a1a2e]">{order.price}</p>
                        <button
                          className={`w-full sm:w-auto px-4 py-2 rounded-lg text-sm font-bold transition-colors ${order.actionClass}`}
                        >
                          {order.action}
                        </button>
                      </div>
                    </div>
                  ))
                )
              ) : (
                <div className="p-8 text-center text-slate-500">
                  <FiPackage className="text-4xl mx-auto mb-3 text-slate-300" />
                  <p>No orders yet</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Wishlist */}
        {activeTab === "wishlist" && (
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-xl font-bold text-[#1a1a2e]">
                My Wishlist ({wishlistItems.length})
              </h2>
            </div>
            <div className="p-6">
              {wishlistItems.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <FiHeart className="text-4xl mx-auto mb-3 text-slate-300" />
                  <p className="font-medium">Your wishlist is empty</p>
                  <p className="text-sm mt-1">Browse products and add your favorites!</p>
                  <Link
                    to="/products"
                    className="inline-flex mt-4 px-4 py-2 bg-primary text-[#1a1a2e] text-sm font-bold rounded-lg"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlistItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-4 border border-slate-100 rounded-xl"
                    >
                      <Link to={`/product/${item.id}`} className="shrink-0">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link to={`/product/${item.id}`}>
                          <h4 className="text-sm font-semibold text-[#1a1a2e] truncate hover:text-primary transition-colors">
                            {item.name}
                          </h4>
                        </Link>
                        <p className="text-sm font-bold text-primary mt-1">
                          ${item.price}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            addToCart(item);
                            toggleWishlist(item);
                          }}
                          className="px-3 py-1.5 bg-primary text-[#1a1a2e] text-xs font-bold rounded-lg hover:bg-primary/90"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <FiTrash2 className="text-sm" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Payment Methods */}
        {activeTab === "payment" && (
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-[#1a1a2e]">Payment Methods</h2>
              <button className="text-sm font-semibold text-primary hover:underline">
                Add New
              </button>
            </div>
            <div className="p-6 text-center py-12 text-slate-500">
              <FiCreditCard className="text-4xl mx-auto mb-3 text-slate-300" />
              <p className="font-medium">No payment methods saved</p>
              <p className="text-sm mt-1">Add a card to speed up checkout</p>
              <button className="mt-4 px-4 py-2 bg-primary text-[#1a1a2e] text-sm font-bold rounded-lg">
                Add Card
              </button>
            </div>
          </section>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-xl font-bold text-[#1a1a2e]">
                Preferences &amp; Settings
              </h2>
            </div>
            <div className="p-6 flex flex-col gap-4">
              {/* Order Notifications */}
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <FiBell className="text-slate-500 text-xl" />
                  <div>
                    <p className="font-medium text-[#1a1a2e]">Order Notifications</p>
                    <p className="text-xs text-slate-500">Receive SMS and Email alerts</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={() => setNotifications((v) => !v)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>

              {/* Dark Mode */}
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <FiMoon className="text-slate-500 text-xl" />
                  <div>
                    <p className="font-medium text-[#1a1a2e]">Dark Mode</p>
                    <p className="text-xs text-slate-500">Sync with system preferences</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={darkMode}
                    onChange={() => setDarkMode((v) => !v)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>

              {/* 2FA */}
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <FiShield className="text-slate-500 text-xl" />
                  <div>
                    <p className="font-medium text-[#1a1a2e]">Two-Factor Authentication</p>
                    <p className="text-xs text-slate-500">Extra security for your account</p>
                  </div>
                </div>
                <button className="text-sm font-bold text-primary">Enable</button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
