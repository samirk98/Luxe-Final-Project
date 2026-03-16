import { Link } from "react-router-dom";
import { FiArrowRight, FiShoppingBag } from "react-icons/fi";
import { products, heroCategories } from "../data/data";
import { useCart } from "../context/CartContext";

const HomePage = () => {
  const { addToCart } = useCart();
  
  // Featured products (first 4 items)
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-white">
      {/* ── Hero Section ── */}
      <section className="px-6 md:px-20 py-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 min-h-[520px] flex items-center">
          {/* Background Pattern/Image */}
          <div className="absolute inset-0 z-0 opacity-60">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAD5uc4f5uHLrdHeUvSHQFaH8OIlvn1oBrTK3-95JpZQ-Y-tIrNxEIH5DvRon8dRmzzWUioxT7WymEme9UrDlAHlBkfEX_ZZ_LBnZe_s6Vblud6MTo3dMmtX9eLgr9giosXl4nH_sqS0QoBqugXA3AF1qV2hhOevAPOdPfNlLNxAEBf4rL7VEDKDEOZye9yluGCasZyLgt0Z3gVnlQxLYTdQFJhgQf3Cekrdp6Z5WFujo9qQniPMSZYU1XsK1_W8KPfgHXMwq-AtAb" 
              alt="Hero Background" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
          </div>
          
          <div className="relative z-10 px-8 md:px-16 max-w-2xl flex flex-col gap-6">
            <span className="inline-block w-fit px-3 py-1 bg-primary text-slate-900 text-[10px] font-black uppercase tracking-widest rounded">
              New Collection 2024
            </span>
            <h1 className="text-white text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
              Define Your <span className="text-primary italic">Signature</span> Look
            </h1>
            <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed">
              Experience the intersection of luxury and street style with our latest curated selection of premium apparel and accessories.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/products" className="bg-primary text-slate-900 px-8 py-4 rounded-xl font-extrabold text-base hover:scale-105 transition-transform">
                Shop Collection
              </Link>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-extrabold text-base hover:bg-white/20 transition-all">
                View Lookbook
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories Quick Links ── */}
      <section className="px-6 md:px-20 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {heroCategories.map((cat) => (
          <Link 
            key={cat.name} 
            to="/products" 
            className="group cursor-pointer relative overflow-hidden rounded-2xl aspect-[4/3] bg-primary/10"
          >
            <img 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              src={cat.image} 
              alt={cat.name} 
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-end p-4">
              <p className="text-white font-bold text-lg">{cat.name}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* ── Featured Products ── */}
      <section className="px-6 md:px-20 py-12 text-[#1a1a2e]">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black tracking-tight">Featured Arrivals</h2>
            <p className="text-slate-500 mt-1">Handpicked essentials for your daily routine.</p>
          </div>
          <Link 
            to="/products" 
            className="text-primary font-bold flex items-center gap-1 hover:underline underline-offset-4"
          >
            View All <FiArrowRight className="text-sm" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group flex flex-col gap-4">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
                <Link to={`/product/${product.id}`}>
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={product.image} 
                    alt={product.name} 
                  />
                </Link>
                <button 
                  onClick={() => addToCart(product)}
                  className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all bg-white text-slate-900 p-3 rounded-xl shadow-lg flex items-center justify-center hover:bg-primary hover:text-white"
                >
                  <FiShoppingBag />
                </button>
                {product.badge && (
                  <span className={`absolute top-4 left-4 ${product.id === 3 ? "bg-slate-900 text-white" : "bg-primary text-slate-900"} text-[10px] font-black px-2 py-0.5 rounded uppercase`}>
                    {product.id === 1 ? "New" : product.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-col">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-bold text-lg hover:text-primary transition-colors">{product.name}</h3>
                </Link>
                <p className="text-slate-500 text-sm">{product.category}</p>
                <p className="font-black mt-1">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Newsletter Section ── */}
      <section className="px-6 md:px-20 py-16">
        <div className="bg-primary rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-md text-center md:text-left text-slate-900">
            <h2 className="text-4xl font-black leading-tight tracking-tight">Join the Inner Circle</h2>
            <p className="font-medium mt-4 text-slate-800">
              Get 15% off your first order and exclusive access to drop notifications.
            </p>
          </div>
          <div className="w-full max-w-md">
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                className="flex-1 bg-white border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-slate-900/20 text-slate-900 placeholder:text-slate-400 outline-none" 
                placeholder="Enter your email" 
                type="email" 
              />
              <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="text-slate-700 text-xs mt-3 text-center sm:text-left">
              By subscribing, you agree to our Privacy Policy.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
