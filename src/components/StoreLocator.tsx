import React, { useState } from "react";
import { MapPin, Navigation, Phone, CalendarCheck, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { stores } from "../data";
import { TranslationSet } from "../types";

interface StoreLocatorProps {
  t: TranslationSet;
}

export function StoreLocator({ t }: StoreLocatorProps) {
  const [selectedStoreIndex, setSelectedStoreIndex] = useState(0);
  const activeStore = stores[selectedStoreIndex];

  return (
    <section id="locator" className="py-24 w-full relative">
      <div className="mx-auto w-full max-w-6xl px-4 relative z-10 space-y-12">
        
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-sm font-medium backdrop-blur-md">
            <MapPin className="w-4 h-4 mr-2 text-rose-500" />
            {t.sectionLocator}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Our Stylist <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-500">Studios</span>
          </h2>
          <p className="text-neutral-400 font-light text-base md:text-lg">
            Experience our eyewear collections in person. Private lounges, optical analysis, and tailor-made physical frame fits.
          </p>
        </div>

        {/* Store Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Store List (Left Column) */}
          <div className="md:col-span-5 space-y-4">
            <div className="text-xs uppercase font-bold text-neutral-500 tracking-wider mb-2">Global Luxury Lounges:</div>
            {stores.map((store, idx) => {
              const isActive = selectedStoreIndex === idx;
              return (
                <button
                  key={store.id}
                  onClick={() => setSelectedStoreIndex(idx)}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border text-left transition-all ${
                    isActive
                      ? "bg-white/10 border-white/20 shadow-xl"
                      : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-lg font-bold text-white flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${idx % 2 === 0 ? "bg-emerald-500 animate-pulse" : "bg-amber-500"}`} />
                      {store.city}
                    </div>
                    <div className="text-xs text-neutral-400 font-light truncate max-w-[280px]">
                      {store.address}
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-neutral-300 font-mono">
                    {idx % 2 === 0 ? "LIVE" : "APPT ONLY"}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Connected store detail drawer (Right Column) */}
          <div className="md:col-span-12 lg:col-span-7">
            <div className="h-full rounded-3xl border border-white/10 bg-black/40 backdrop-blur-3xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden shadow-2xl">
              
              {/* background lighting gradient */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.02] blur-[80px] pointer-events-none" />

              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">EXQUISITE LOCATION</span>
                    <h3 className="text-3xl font-extrabold text-white">{activeStore.city} Flagship</h3>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${activeStore.address}`}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 hover:bg-white/15 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" /> Navigate Salon
                  </a>
                </div>

                {/* Info specifications list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-neutral-300 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-neutral-500 uppercase font-mono">Boutique Hours</div>
                      <div className="text-sm font-semibold text-white mt-0.5">{activeStore.hours}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-neutral-300 mt-0.5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-neutral-500 uppercase font-mono">Direct Salon Line</div>
                      <div className="text-sm font-semibold text-white mt-0.5">{activeStore.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 col-span-1 sm:col-span-2">
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mt-0.5">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-emerald-500 uppercase font-mono">In-Store Amenities</div>
                      <p className="text-xs text-neutral-300 mt-1 leading-relaxed font-light">
                        Optical refractive tests (free with purchase), personalized carbon shell custom moulding, private VIP style advisors, carbon fiber chassis adjustments, and immediate collection handovers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Locator Call-to-action button */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-yellow-500/10 text-yellow-500">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <p className="text-xs text-neutral-400 font-light">
                    Book a physical priority styling session or custom eye test below in our <span className="text-white font-semibold">{activeStore.city} Flagship</span> lounge.
                  </p>
                </div>
                <a
                  href="#booking"
                  className="px-5 py-2.5 bg-white text-black text-xs font-bold rounded-xl hover:bg-neutral-200 transition-colors whitespace-nowrap"
                >
                  Book Priority Slot
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
