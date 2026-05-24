/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Navbar } from "./components/ui/navbar";
import { SplineSceneBasic } from "./components/ui/demo";
import { TryOnScanner } from "./components/TryOnScanner";
import { ProductShowcase } from "./components/ProductShowcase";
import { StoreLocator } from "./components/StoreLocator";
import { AppointmentForm } from "./components/AppointmentForm";
import { AdminDashboard } from "./components/AdminDashboard";
import { Chatbox } from "./components/Chatbox";
import { Footer } from "./components/ui/footer-section";
import { products, translations } from "./data";
import { EyewearProduct, CartItem, Booking, LanguageCode } from "./types";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MessageCircle, Heart, Trash2, Check, ArrowRight, ShieldCheck, Star } from "lucide-react";

export default function App() {
  const [lang, setLang] = useState<LanguageCode>("en");
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<EyewearProduct[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "b1",
      name: "Sofia Coppola",
      email: "sofia@luxe-cinema.it",
      date: "2026-05-28",
      time: "14:30",
      serviceType: "Bespoke Titanium Chassis Fitting",
      location: "Milan",
      status: "Confirmed",
    },
    {
      id: "b2",
      name: "Hiroshi Fujiwara",
      email: "fujiwara@fragment.jp",
      date: "2026-06-03",
      time: "11:00",
      serviceType: "In-Store Luxury Styling Session",
      location: "Tokyo",
      status: "Confirmed",
    }
  ]);

  const [adminOpen, setAdminOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);
  const [sysAlert, setSysAlert] = useState<string | null>(null);

  // Active prices list which the admin can modify in local memory
  const [activeProducts, setActiveProducts] = useState<EyewearProduct[]>(products);
  const [salesCount, setSalesCount] = useState(1);
  const [totalRevenue, setTotalRevenue] = useState(380);

  const t = translations[lang];

  // System notification toast trigger
  const triggerAlert = (msg: string) => {
    setSysAlert(msg);
    setTimeout(() => {
      setSysAlert(null);
    }, 4000);
  };

  const handleAddToCart = (product: EyewearProduct, color: string, width: string) => {
    // Check if item exists
    const existingIndex = cart.findIndex(
      (c) => c.product.id === product.id && c.selectedColor === color
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      setCart(updated);
    } else {
      setCart((prev) => [...prev, { product, quantity: 1, selectedColor: color }]);
    }
    triggerAlert(`${product.name} (${color}) ${t.addedToCart}`);
  };

  const handleRemoveFromCart = (index: number) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const handleToggleWishlist = (product: EyewearProduct) => {
    const exists = wishlist.some((w) => w.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((w) => w.id !== product.id));
    } else {
      setWishlist((prev) => [...prev, product]);
      triggerAlert(`${product.name} ${t.addedToWishlist}`);
    }
  };

  const handleBookSession = (newBooking: {
    name: string;
    email: string;
    date: string;
    time: string;
    serviceType: string;
    location: string;
  }) => {
    const bookingInstance: Booking = {
      id: Math.random().toString(),
      ...newBooking,
      status: "Confirmed",
    };
    setBookings((prev) => [...prev, bookingInstance]);
    triggerAlert(`Bespoke Styling Schedule confirmed in ${newBooking.location}!`);
  };

  // Admin adjustments
  const handleUpdatePrice = (prodId: string, newPrice: number) => {
    setActiveProducts((prev) =>
      prev.map((p) => (p.id === prodId ? { ...p, price: newPrice } : p))
    );
    triggerAlert(`Core catalog updated! Refreshed price mapping.`);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    triggerAlert("Reservation cancelled successfully.");
  };

  // Checkout pricing math
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setSalesCount((prev) => prev + cart.length);
    setTotalRevenue((prev) => prev + cartTotal);
    triggerAlert(t.checkoutSuccess);
    setCart([]);
    setCartDrawerOpen(false);
  };

  return (
    <div className={`min-h-screen text-white relative transition-colors duration-700 font-sans overflow-x-hidden ${
      themeMode === "dark" 
        ? "bg-black text-white selection:bg-white/20" 
        : "bg-stone-50 text-stone-900 selection:bg-black/10"
    }`}>
      
      {/* Background Ambience Rig */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {themeMode === "dark" ? (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06)_0%,transparent_60%)]" />
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-white/[0.015] to-transparent" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,0,0,0.03)_0%,transparent_60%)]" />
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-black/[0.01] to-transparent" />
          </>
        )}
      </div>

      {/* Luxury Global Notification Alert */}
      <AnimatePresence>
        {sysAlert && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className="fixed top-24 left-1/2 z-[100] px-5 py-3 rounded-full bg-neutral-900 text-white border border-white/20 text-xs font-semibold flex items-center gap-2.5 shadow-2xl backdrop-blur-xl"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {sysAlert}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Dynamic System Dashboard stats (Animated Statistics) */}
      <div className="w-full bg-neutral-950/80 border-b border-white/5 py-2 relative z-50 text-[10px] font-mono text-neutral-500 tracking-wider flex items-center justify-center gap-6 overflow-x-auto whitespace-nowrap px-4">
        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> MILAN FLAGSHIP ONLINE</span>
        <span>•</span>
        <span className="text-neutral-400">9G BETA-TITANIUM CHASSIS FRAME LIMITS REACHED</span>
        <span>•</span>
        <span className="text-zinc-300">FREE WORLDWIDE SECURE AIR SHIPPING ACTIVE</span>
      </div>

      <Navbar
        lang={lang}
        onLangChange={setLang}
        themeMode={themeMode}
        onThemeChange={() => setThemeMode((m) => (m === "dark" ? "light" : "dark"))}
        cartCount={cart.reduce((tot, item) => tot + item.quantity, 0)}
        onCartClick={() => {
          setCartDrawerOpen(true);
          setWishlistDrawerOpen(false);
        }}
        wishlistCount={wishlist.length}
        onWishlistClick={() => {
          setWishlistDrawerOpen(true);
          setCartDrawerOpen(false);
        }}
        adminOpen={adminOpen}
        onAdminToggle={() => setAdminOpen((a) => !a)}
      />

      <main className="w-full flex flex-col items-center relative z-10 pt-24 md:pt-28 lg:pt-24">
        
        {/* Fullscreen 3D Hero section */}
        <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-16 md:pt-12 md:pb-12 text-center md:text-left">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 p-6 md:p-12 bg-black/45 backdrop-blur-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left description column */}
              <div className="lg:col-span-12 xl:col-span-5 space-y-6 flex flex-col justify-center items-center text-center xl:items-start xl:text-left lg:pb-4 xl:pb-0">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs font-semibold backdrop-blur-md font-mono"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {t.heroBadge}
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-white via-neutral-100 to-neutral-400 tracking-tight leading-[1.1]"
                >
                  {t.heroTitle}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-neutral-400 text-sm md:text-base leading-relaxed font-light max-w-md"
                >
                  {t.heroSubtitle}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap items-center justify-center xl:justify-start gap-4"
                >
                  <a
                    href="#products"
                    className="px-6 py-3.5 rounded-full bg-white text-black font-bold text-xs hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] flex items-center gap-2"
                  >
                    {t.heroCtaBuy} <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#tryon"
                    className="px-6 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-bold text-xs hover:bg-white/10 transition-colors"
                  >
                    {t.heroCtaTry}
                  </a>
                </motion.div>
              </div>

              {/* Right column with Spline viewport */}
              <div className="lg:col-span-12 xl:col-span-7 min-h-[380px] sm:min-h-[450px] md:min-h-[600px]">
                <SplineSceneBasic />
              </div>

            </div>
          </div>
        </div>

        {/* Dynamic Animated Statistics section */}
        <section className="w-full max-w-6xl px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 relative">
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 text-center">
            <div className="text-2xl font-extrabold text-white font-mono">11g</div>
            <div className="text-xs text-neutral-400 font-light mt-1">Average Chassis Weight</div>
          </div>
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 text-center">
            <div className="text-2xl font-extrabold text-white font-mono">99.9%</div>
            <div className="text-xs text-neutral-400 font-light mt-1">Ocular Solar Defense</div>
          </div>
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 text-center">
            <div className="text-2xl font-extrabold text-white font-mono">14 Days</div>
            <div className="text-xs text-neutral-400 font-light mt-1">Italian Bespoke Try-On Trial</div>
          </div>
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 text-center">
            <div className="text-2xl font-extrabold text-[#f59e0b] font-mono">100%</div>
            <div className="text-xs text-neutral-400 font-light mt-1">Bio-Acetate & Pure Titanium</div>
          </div>
        </section>

        {/* Core Admin Panel Area */}
        <AnimatePresence>
          {adminOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full overflow-hidden"
            >
              <AdminDashboard
                products={activeProducts}
                bookings={bookings}
                salesCount={salesCount}
                totalRevenue={totalRevenue}
                onUpdatePrice={handleUpdatePrice}
                onCancelBooking={handleCancelBooking}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Showcase Section */}
        <ProductShowcase
          products={activeProducts}
          t={t}
          lang={lang}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlist.map((w) => w.id)}
        />

        {/* AI Virtual Try On Section */}
        <TryOnScanner
          products={activeProducts}
          t={t}
          lang={lang}
        />

        {/* Lux Testimonials Curations Section */}
        <section className="py-24 w-full relative border-t border-b border-white/5 bg-black/[0.15]">
          <div className="mx-auto w-full max-w-5xl px-4 text-center space-y-12">
            <div className="space-y-3">
              <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">
                {t.sectionTestimonials}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">Worn by Visionaries</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />)}
                </div>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  "The weightlessness is staggering. The AeroGlass Titanium frames feel like an extension of my sight, and the glare-shield transit is instant inside Ginza arrays. Cyber luxury in its purest crystallization."
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#94a3b8] to-[#1e293b]" />
                  <div>
                    <div className="text-xs font-bold text-white">Yoko Takahashi</div>
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">Creative Director, Tokyo</div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />)}
                </div>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  "Absolutely elite craftsmanship. The bio-acetate on the Spectre Dark feels magnificent. The online AI Try-On fits and calibration mirrored my geometry exactly. Immediate delivery to Milan in 24 hours."
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 to-rose-500" />
                  <div>
                    <div className="text-xs font-bold text-white">Lorenzo Castiglione</div>
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">Exquisite Curator, Milan</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Flagship Store Locations */}
        <StoreLocator t={t} />

        {/* Priority Appointment Scheduling reservation form */}
        <AppointmentForm t={t} onBook={handleBookSession} />

      </main>

      {/* SHOPPING CART OVERLAY DRAWER PANEL */}
      <AnimatePresence>
        {cartDrawerOpen && (
          <div className="fixed inset-0 z-[110] flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartDrawerOpen(false)}
              className="absolute inset-0 bg-black"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-neutral-900 border-l border-white/10 p-6 shadow-2xl flex flex-col justify-between"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Luxury Cart</h3>
                <button
                  onClick={() => setCartDrawerOpen(false)}
                  className="text-xs text-neutral-400 hover:text-white px-2.5 py-1.5 rounded-full bg-white/5"
                >
                  Return Store
                </button>
              </div>

              {/* Items scroll */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20 text-sm text-neutral-500 font-light">
                    Your luxury collection cart is currently empty.
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-white">{item.product.name}</div>
                        <p className="text-xs text-neutral-400 font-mono">FINISH: {item.selectedColor}</p>
                        <p className="text-[10px] text-neutral-500 font-mono">QNTY: {item.quantity}</p>
                      </div>
                      <div className="text-right flex flex-col justify-between items-end">
                        <span className="text-sm font-bold text-neutral-300">${item.product.price * item.quantity}</span>
                        <button
                          onClick={() => handleRemoveFromCart(idx)}
                          className="text-red-400 hover:text-red-300 text-[10px] uppercase font-bold"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Check out actions */}
              <div className="border-t border-white/10 pt-4 space-y-4 bg-transparent z-10">
                <div className="flex items-center justify-between text-sm text-neutral-300">
                  <span>Gross Total Valuation</span>
                  <span className="text-xl font-bold font-mono text-white">${cartTotal}</span>
                </div>
                <p className="text-[10px] text-neutral-500 leading-normal">
                  Our dispatch logistics prepare express aerospace deliveries within 24 hours. Secured by private encrypted tokens.
                </p>
                <button
                  disabled={cart.length === 0}
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-white text-black text-xs font-bold rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer text-center"
                >
                  Authorize Purchase • ${cartTotal}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* WISHLIST SIDE DRAWER PANEL */}
      <AnimatePresence>
        {wishlistDrawerOpen && (
          <div className="fixed inset-0 z-[110] flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setWishlistDrawerOpen(false)}
              className="absolute inset-0 bg-black"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-neutral-900 border-l border-white/10 p-6 shadow-2xl flex flex-col justify-between"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Private Wishlist</h3>
                <button
                  onClick={() => setWishlistDrawerOpen(false)}
                  className="text-xs text-neutral-400 hover:text-white px-2.5 py-1.5 rounded-full bg-white/5"
                >
                  Return Store
                </button>
              </div>

              {/* Items scroll */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {wishlist.length === 0 ? (
                  <div className="text-center py-20 text-sm text-neutral-500 font-light">
                    Your private wishlisted designs are currently empty.
                  </div>
                ) : (
                  wishlist.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex justify-between items-center gap-4">
                      <div>
                        <div className="text-sm font-semibold text-white">{item.name}</div>
                        <p className="text-[11px] text-neutral-400 font-light mt-0.5">{item.material}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            handleAddToCart(item, item.colorOptions[0], "Standard (136mm)");
                            setWishlistDrawerOpen(false);
                          }}
                          className="px-3 py-1.5 bg-white text-black text-[10px] font-bold rounded-lg hover:bg-neutral-200 transition-colors"
                        >
                          Acquire
                        </button>
                        <button
                          onClick={() => handleToggleWishlist(item)}
                          className="p-1.5 text-neutral-400 hover:text-white"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-[10px] text-neutral-500 text-center">
                  Private curation indexes are preserved temporarily on secure local device tokens.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />

      {/* COLLAPSIBLE SMART GEMINI CONCIERGE CHATBOT WIDGET */}
      <Chatbox />
    </div>
  );
}
