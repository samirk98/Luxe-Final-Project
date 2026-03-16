import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser, FiMenu, FiX, FiZap } from "react-icons/fi";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { itemCount } = useCart();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const links = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Products" },
    { to: "/about", label: "About" },
    { to: "/profile?tab=orders", label: "Contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav  className="sticky top-0 z-50 bg-white border-b border-[#e0d8cc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span
              className="flex items-center justify-center w-9 h-9 rounded-lg"
              style={{ backgroundColor: "#F5C518" }}
            >
              <FiZap className="text-[#1a1a2e] text-lg font-bold" strokeWidth={3} />
            </span>
            <span className="text-xl font-black text-[#1a1a2e] tracking-tight">LUXE</span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8 ml-10">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? "text-[#F5C518]"
                    : "text-[#1a1a2e] hover:text-[#F5C518]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-xs mx-8">
            <div className="relative w-full">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999] text-sm" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-[#ddd] rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-[#F5C518]/50 focus:border-[#F5C518] transition text-[#1a1a2e]"
              />
            </div>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#1a1a2e] hover:bg-[#e0d8cc] transition-colors"
            >
              <FiShoppingCart className="text-xl" />
              {itemCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 text-[#1a1a2e] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#F5C518" }}
                >
                  {itemCount}
                </span>
              )}
            </Link>

            <Link
              to="/profile"
              className="w-9 h-9 flex items-center justify-center rounded-full overflow-hidden bg-[#1a1a2e]"
            >
              <FiUser className="text-white text-sm" />
            </Link>

            {/* Mobile toggle */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-full text-[#1a1a2e] hover:bg-[#e0d8cc]"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-[#e0d8cc] mt-2 pt-4 space-y-1">
            <div className="relative mb-3">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999] text-sm" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-[#ddd] rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-[#F5C518]/50"
              />
            </div>
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? "bg-[#F5C518] text-[#1a1a2e]"
                    : "text-[#1a1a2e] hover:bg-[#e0d8cc]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
