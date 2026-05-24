import React, { useState } from "react";
import { Heart, ShoppingBag, Eye, ShieldCheck, Tag, Medal, Filter, Star, Check } from "lucide-react";
import { EyewearProduct, LanguageCode, TranslationSet } from "../types";
import { motion, AnimatePresence } from "framer-motion";

interface ProductShowcaseProps {
  products: EyewearProduct[];
  t: TranslationSet;
  lang: LanguageCode;
  onAddToCart: (prod: EyewearProduct, color: string, width: string) => void;
  onToggleWishlist: (prod: EyewearProduct) => void;
  wishlistIds: string[];
}

export function ProductShowcase({
  products,
  t,
  lang,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}: ProductShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedWidths, setSelectedWidths] = useState<Record<string, string>>({}); // product.id -> "Standard"
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({}); // product.id -> colorName
  const [activeQuickView, setActiveQuickView] = useState<EyewearProduct | null>(null);

  const categories = ["All", "Sunglasses", "Optical", "Blue-Light"];

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleWidthChange = (productId: string, width: string) => {
    setSelectedWidths(prev => ({ ...prev, [productId]: width }));
  };

  const handleColorChange = (productId: string, color: string) => {
    setSelectedColors(prev => ({ ...prev, [productId]: color }));
  };

  return (
    <section id="products" className="py-24 w-full relative">
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/[0.01] blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl px-4 relative z-10 space-y-16">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-3">
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-sm font-medium backdrop-blur-md">
              <Star className="w-4 h-4 mr-2 text-yellow-500 fill-yellow-500" />
              {t.sectionProducts}
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Curated Eyewear <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-500">Masterpieces</span>
            </h2>
            <p className="text-neutral-400 font-light text-base max-w-xl">
              Impeccably detailed. Hand-polished chassis. Zero architectural compromise. Discover your signature aesthetic look.
            </p>
          </div>

          {/* Core filter row */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-neutral-400 font-medium mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter by:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                  selectedCategory === cat
                    ? "bg-white text-black border-white shadow-xl"
                    : "bg-white/5 text-neutral-400 border-white/10 hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((prod) => {
              const isWishlisted = wishlistIds.includes(prod.id);
              const activeColor = selectedColors[prod.id] || prod.colorOptions[0];
              const activeWidth = selectedWidths[prod.id] || "Standard (136mm)";

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  key={prod.id}
                  className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-black/40 backdrop-blur-2xl transition-all duration-500 hover:border-white/20 p-6 flex flex-col justify-between shadow-2xl shadow-black/80"
                >
                  <div>
                    {/* SVG/CSS Graphic of Eyewear inside frame */}
                    <div className="relative w-full aspect-video rounded-2xl bg-neutral-950 overflow-hidden border border-white/5 flex items-center justify-center p-6 group-hover:bg-neutral-900/60 transition-colors">
                      {/* Interactive Spec Badge */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-neutral-300 font-mono">
                        {prod.weight} WEIGHT
                      </span>

                      {/* Wishlist Button */}
                      <button
                        onClick={() => onToggleWishlist(prod)}
                        className={`absolute top-3 right-3 p-2.5 rounded-full border transition-all z-20 ${
                          isWishlisted
                            ? "bg-red-500/20 border-red-500/30 text-red-500 hover:scale-110"
                            : "bg-black/40 border-white/10 text-neutral-400 hover:text-white hover:bg-neutral-800"
                        }`}
                        title="Add to Wishlist"
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500" : ""}`} />
                      </button>

                      {/* Render custom abstract aesthetic placeholder based on current selection */}
                      <div className="w-40 h-16 relative z-10 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-500">
                        {prod.id === "spectre-dark" && (
                          <div className="w-full h-full rounded-full border-2 border-neutral-700 bg-neutral-900 flex items-center justify-center shadow-lg">
                            <div className="w-[45%] h-[80%] rounded-l-full bg-neutral-800 border-r border-neutral-700 inline-block" />
                            <div className="w-[10%] h-1 bg-neutral-500" />
                            <div className="w-[45%] h-[80%] rounded-r-full bg-neutral-800 border-l border-neutral-700 inline-block" />
                          </div>
                        )}
                        {prod.id === "aurora-glass" && (
                          <div className="w-full h-full rounded-full border-2 border-emerald-900 bg-teal-950/60 flex items-center justify-center shadow-lg shadow-cyan-900/20">
                            <div className="w-[45%] h-[80%] rounded-full bg-gradient-to-tr from-cyan-900 to-indigo-900 inline-block opacity-90" />
                            <div className="w-[10%] h-1 bg-cyan-400" />
                            <div className="w-[45%] h-[80%] rounded-full bg-gradient-to-tr from-cyan-900 to-indigo-900 inline-block opacity-90" />
                          </div>
                        )}
                        {prod.id === "aeroglass-titanium" && (
                          <div className="w-full h-full bg-transparent flex items-center justify-center p-2">
                            <div className="w-[45%] h-[60%] rounded-[10px] border border-zinc-600 bg-zinc-800/40 inline-block" />
                            <div className="w-[10%] h-px bg-zinc-400" />
                            <div className="w-[45%] h-[60%] rounded-[10px] border border-zinc-600 bg-zinc-800/40 inline-block" />
                          </div>
                        )}
                        {prod.id === "quantum-blue" && (
                          <div className="w-full h-full rounded-[15px] border-2 border-blue-800 bg-indigo-950/40 flex items-center justify-center shadow-lg shadow-blue-900/10">
                            <div className="w-[45%] h-[75%] rounded-[12px] bg-gradient-to-tr from-blue-900 to-blue-700 inline-block opacity-85" />
                            <div className="w-[10%] h-1.5 bg-blue-500" />
                            <div className="w-[45%] h-[75%] rounded-[12px] bg-gradient-to-tr from-blue-900 to-blue-700 inline-block opacity-85" />
                          </div>
                        )}
                        {prod.id === "solar-eclipse" && (
                          <div className="w-full h-12 rounded-[6px] border-2 border-amber-900 bg-amber-950/40 flex items-center justify-center overflow-hidden">
                            <div className="w-full h-8 bg-gradient-to-r from-amber-600 via-amber-900 to-amber-700 opacity-90" />
                          </div>
                        )}
                        {prod.id === "zenith-lumina" && (
                          <div className="w-full h-full rounded-full border border-amber-500/20 flex items-center justify-center">
                            <div className="w-14 h-14 rounded-full border-4 border-amber-600 bg-amber-900/30 inline-block" />
                            <div className="w-4 h-1 bg-amber-600" />
                            <div className="w-14 h-14 rounded-full border-4 border-amber-600 bg-amber-900/30 inline-block" />
                          </div>
                        )}
                      </div>

                      {/* Quick view button overlay */}
                      <button
                        onClick={() => setActiveQuickView(prod)}
                        className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-black/80 border border-white/10 text-neutral-300 text-xs font-semibold hover:bg-neutral-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> High-Spec Info
                      </button>
                    </div>

                    {/* Product Name + Price tag info */}
                    <div className="mt-5 flex items-start justify-between">
                      <div className="space-y-1">
                        <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">
                          {prod.category}
                        </span>
                        <h3 className="text-xl font-bold text-white tracking-tight">{prod.name}</h3>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-extrabold text-neutral-300">
                          ${prod.price}
                        </span>
                        <div className="text-[10px] text-neutral-400 font-mono mt-0.5">VAT INCL.</div>
                      </div>
                    </div>

                    {/* Short description */}
                    <p className="mt-3 text-neutral-400 text-sm leading-relaxed font-light line-clamp-2">
                      {prod.description}
                    </p>

                    {/* Color selection row */}
                    <div className="mt-5 space-y-2">
                      <div className="text-[11px] text-neutral-500 font-medium">Select Theme Finish:</div>
                      <div className="flex gap-2">
                        {prod.colorOptions.map((color) => (
                          <button
                            key={color}
                            onClick={() => handleColorChange(prod.id, color)}
                            className={`px-2.5 py-1 rounded-md text-[10px] border transition-all ${
                              activeColor === color
                                ? "bg-white/15 border-white/40 text-white"
                                : "bg-white/[0.02] border-white/5 text-neutral-400 hover:border-white/15"
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Width options selection */}
                    <div className="mt-4 space-y-2">
                      <div className="text-[11px] text-neutral-500 font-medium">Calibrated Chassis Width:</div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {["Narrow (130mm)", "Standard (136mm)", "Wide (142mm)"].map((width) => (
                          <button
                            key={width}
                            onClick={() => handleWidthChange(prod.id, width)}
                            className={`py-1 rounded-md text-[9px] text-center border transition-all ${
                              activeWidth === width
                                ? "bg-white text-black border-white font-bold"
                                : "bg-white/[0.02] border-white/5 text-neutral-400 hover:border-white/15"
                            }`}
                          >
                            {width.split(" ")[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Add to luxury cart button */}
                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1 text-xs text-neutral-400">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="font-bold text-white">{prod.rating}</span> ({prod.reviews} reviews)
                    </div>
                    
                    <button
                      onClick={() => onAddToCart(prod, activeColor, activeWidth)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-black bg-white hover:bg-neutral-200 transition-all hover:scale-[1.03] active:scale-[0.98]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Acquire Frame
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* QUICK VIEW SPECIFICATION MODAL DRAWER */}
      <AnimatePresence>
        {activeQuickView && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-neutral-900 border border-white/20 rounded-[32px] p-6 md:p-8 space-y-6 relative overflow-hidden"
            >
              {/* background lighting glow */}
              <div className="absolute top-0 left-0 w-full h-[150px] bg-white/[0.02] pointer-events-none" />

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">Engineering Specs Blueprint</span>
                  <h3 className="text-2xl font-extrabold text-white">{activeQuickView.name}</h3>
                </div>
                <button
                  onClick={() => setActiveQuickView(null)}
                  className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs hover:bg-white/10"
                >
                  Close
                </button>
              </div>

              <div className="space-y-4 text-sm font-light text-neutral-300">
                <p>{activeQuickView.description}</p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="space-y-1 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">Structural Material</div>
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Medal className="w-3.5 h-3.5 text-zinc-400" /> {activeQuickView.material}
                    </div>
                  </div>
                  <div className="space-y-1 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">Chassis Net Weight</div>
                    <div className="text-sm font-bold text-white">
                      {activeQuickView.weight}
                    </div>
                  </div>
                  <div className="space-y-1 bg-white/[0.02] p-3 rounded-xl border border-white/5 col-span-2">
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">Optic Lens Shield</div>
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> {activeQuickView.lensFeature}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2 text-xs text-neutral-400">
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> 14-days Italian Style Trial Included
                  </span>
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center bg-white/5 p-4 rounded-2xl">
                <div>
                  <span className="text-neutral-400 text-xs">Exquisite pricing</span>
                  <div className="text-xl font-extrabold text-white">${activeQuickView.price}</div>
                </div>
                <button
                  onClick={() => {
                    onAddToCart(activeQuickView, activeQuickView.colorOptions[0], "Standard (136mm)");
                    setActiveQuickView(null);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-all"
                >
                  Acquire Frame
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
