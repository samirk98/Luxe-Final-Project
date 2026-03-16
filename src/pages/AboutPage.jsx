import { useState } from "react";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiGlobe,
  FiShare2,
} from "react-icons/fi";

const AboutPage = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you soon.");
    setForm({ firstName: "", lastName: "", email: "", message: "" });
  };

  const features = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m8.66-10h-1M4.34 12h-1m15.07-6.07-.7.7M6.29 17.71l-.7.7m12.72 0-.7-.7M6.29 6.29l-.7-.7" />
          <circle cx="12" cy="12" r="4" strokeLinecap="round" />
        </svg>
      ),
      title: "Sustainable",
      desc: "Eco-friendly materials and ethical production.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Premium Quality",
      desc: "Hand-picked items that last a lifetime.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
        </svg>
      ),
      title: "Fast Shipping",
      desc: "Global reach with local care.",
    },
  ];

  const contactInfo = [
    {
      icon: FiMapPin,
      title: "Visit Us",
      detail: "123 Design Avenue, Creative Quarter, NY 10001",
    },
    {
      icon: FiMail,
      title: "Email Support",
      detail: "hello@shopease.com",
    },
    {
      icon: FiPhone,
      title: "Call Us",
      detail: "+1 (555) 000-1234",
    },
  ];

  return (
    <div>
      {/* ── Hero ── */}
      <div className="px-4 md:px-40 py-8">
        <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden shadow-xl">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%),
                url("https://picsum.photos/seed/about-banner/1400/600")`,
            }}
          />
          <div className="absolute bottom-0 left-0 p-6 md:p-12">
            <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">
              Crafting Quality Since 2010
            </h1>
          </div>
        </div>
      </div>

      {/* ── Our Journey ── */}
      <section className="px-4 md:px-40 py-12 flex flex-col items-center text-center">
        <div className="max-w-[800px]">
          <h2 className="text-slate-900 text-3xl font-bold mb-6">
            Our Journey
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-6">
            We started with a simple mission: to bring high-quality, sustainable
            products to your doorstep. What began as a small workshop in a
            backyard has grown into a global community of designers and creators
            dedicated to functional aesthetics.
          </p>
          <p className="text-slate-600 text-lg leading-relaxed mb-10">
            Our team is dedicated to sourcing the finest materials and ensuring
            every piece meets our rigorous standards of excellence. We believe
            that good design should be accessible, durable, and bring a splash
            of joy to your everyday life.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-200">
            {features.map((f) => (
              <div key={f.title} className="flex flex-col items-center">
                <div className="bg-primary/20 text-primary p-4 rounded-full mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-lg mb-2 text-slate-900">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Get in Touch ── */}
      <section
        id="contact"
        className="px-4 md:px-40 py-20 bg-slate-50"
      >
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left — Contact Info */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold mb-6 text-slate-900">
              Get in Touch
            </h2>
            <p className="text-slate-600 mb-8">
              Have questions about our products or want to discuss a custom
              order? Our friendly team is here to help. Reach out to us through
              the form or visit our showroom.
            </p>
            <div className="space-y-6">
              {contactInfo.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="flex items-center gap-4">
                  <div className="bg-primary text-[#1a1a2e] p-2 rounded-lg shrink-0">
                    <Icon className="text-xl" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{title}</p>
                    <p className="text-slate-500 text-sm">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="lg:w-1/2 bg-white p-8 rounded-xl shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-slate-700">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className="rounded-lg border border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary px-4 py-2 text-sm outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-slate-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="rounded-lg border border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary px-4 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="rounded-lg border border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary px-4 py-2 text-sm outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  rows={4}
                  className="rounded-lg border border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary px-4 py-2 text-sm outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-[#1a1a2e] font-bold py-3 rounded-lg hover:brightness-105 transition-all shadow-md shadow-primary/20"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Location Preview ── */}
      <div className="px-4 md:px-40 py-12">
        <div className="w-full h-[300px] bg-slate-200 rounded-xl flex items-center justify-center relative overflow-hidden">
          <img
            src="https://picsum.photos/seed/nymap/1200/400"
            alt="New York location"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="relative z-10 flex flex-col items-center">
            <FiMapPin className="text-primary text-5xl mb-2" />
            <span className="bg-white px-4 py-2 rounded-full font-bold shadow-lg text-[#1a1a2e]">
              New York Showroom
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
