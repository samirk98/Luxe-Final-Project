import { Link } from "react-router-dom";
import { FiZap, FiGlobe, FiShare2, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#0f1422" }} className="text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5">
              <span
                className="flex items-center justify-center w-9 h-9 rounded-lg"
                style={{ backgroundColor: "#F5C518" }}
              >
                <FiZap className="text-[#1a1a2e] text-lg" strokeWidth={3} />
              </span>
              <span className="text-xl font-black text-white tracking-tight">LUXE</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Elevating everyday life with curated premium goods that blend functionality with timeless aesthetics.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: FiGlobe, label: "Language" },
                { Icon: FiShare2, label: "Share" },
                { Icon: FiMail, label: "Email" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-[#F5C518] hover:text-[#F5C518] transition-all"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Shop</h4>
            <ul className="space-y-3">
              {["New Arrivals", "Best Sellers", "Sales & Offers", "Store Locator"].map((item) => (
                <li key={item}>
                  <Link
                    to="/products"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Support</h4>
            <ul className="space-y-3">
              {["Order Status", "Shipping Info", "Returns", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link
                    to="/about"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Company</h4>
            <ul className="space-y-3">
              {["Our Story", "Careers", "Sustainability", "Press"].map((item) => (
                <li key={item}>
                  <Link
                    to="/about"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © 2024 Luxe E-commerce. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
