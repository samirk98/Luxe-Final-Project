import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMail,
  FiLock,
  FiUser,
  FiEye,
  FiEyeOff,
  FiArrowRight,
} from "react-icons/fi";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(isLogin ? "Signed in successfully!" : "Account created successfully!");
    navigate("/");
  };

  const inputClass =
    "w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 text-[#1a1a2e]";

  return (
    <div className="flex-1 flex items-center justify-center p-4 lg:p-10 min-h-[80vh] bg-[#f8f8f5]">
      <div className="w-full max-w-[480px] flex flex-col gap-8">

        {/* Hero Banner */}
        <div className="w-full rounded-xl overflow-hidden aspect-[21/9] relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
          <div
            className="w-full h-full bg-center bg-no-repeat bg-cover"
            style={{
              backgroundImage: `url("https://picsum.photos/seed/auth-banner/900/400")`,
            }}
          />
          <div className="absolute bottom-4 left-6 z-20">
            <h1 className="text-white text-2xl font-bold">Luxe Collection</h1>
            <p className="text-white/80 text-sm">Experience premium shopping</p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          {/* Title */}
          <div className="flex flex-col gap-2 mb-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e]">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-slate-500">
              {isLogin
                ? "Log in to your account to continue your journey."
                : "Sign up to start your Luxe experience."}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-200 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 flex flex-col items-center justify-center pb-3 border-b-2 transition-colors ${
                isLogin
                  ? "border-primary text-[#1a1a2e]"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              <span className="text-sm font-bold uppercase tracking-wider">
                Login
              </span>
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 flex flex-col items-center justify-center pb-3 border-b-2 transition-colors ${
                !isLogin
                  ? "border-primary text-[#1a1a2e]"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              <span className="text-sm font-bold uppercase tracking-wider">
                Register
              </span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Full Name (Register only) */}
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleChange("name")}
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="name@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>
                {isLogin && (
                  <button
                    type="button"
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange("password")}
                  placeholder="••••••••"
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <FiEyeOff className="text-xl" /> : <FiEye className="text-xl" />}
                </button>
              </div>
            </div>

            {/* Confirm Password (Register only) */}
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">
                  Confirm Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
                  <input
                    type="password"
                    value={form.confirmPassword}
                    onChange={handleChange("confirmPassword")}
                    placeholder="••••••••"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Remember Me (Login only) */}
            {isLogin && (
              <div className="flex items-center gap-2 py-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={() => setRememberMe((v) => !v)}
                  className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300 accent-primary"
                />
                <label
                  htmlFor="remember"
                  className="text-sm text-slate-500 select-none"
                >
                  Stay logged in for 30 days
                </label>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-primary text-[#1a1a2e] font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>{isLogin ? "Sign In to Account" : "Create Account"}</span>
              <FiArrowRight />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-slate-400 font-medium">
                Or continue with
              </span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 px-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              {/* Google Icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.152 1.152-2.8 2.392-5.912 2.392-4.856 0-8.544-3.92-8.544-8.776s3.688-8.776 8.544-8.776c2.624 0 4.544 1.032 5.944 2.36l2.304-2.304C18.472 1.152 15.84 0 12.48 0 5.64 0 0 5.64 0 12.48S5.64 24.96 12.48 24.96c3.696 0 6.48-1.216 8.68-3.512 2.264-2.264 2.976-5.464 2.976-8.016 0-.768-.064-1.488-.184-2.12h-11.472z" />
              </svg>
              <span className="text-sm font-semibold text-[#1a1a2e]">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 px-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              {/* Apple Icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.42c1.39.07 2.35.76 3.16.77 1.2-.23 2.35-.89 3.62-.79 1.55.13 2.71.77 3.47 1.94-3.14 1.88-2.4 6.06.75 7.17-.62 1.56-1.35 3.11-3 3.77zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <span className="text-sm font-semibold text-[#1a1a2e]">Apple</span>
            </button>
          </div>
        </div>

        {/* Footer Link */}
        <p className="text-center text-sm text-slate-500">
          {isLogin ? "Don't have an account yet? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary font-bold hover:underline"
          >
            {isLogin ? "Join ShopEase Rewards" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
