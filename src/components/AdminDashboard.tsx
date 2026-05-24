import React, { useState } from "react";
import { ShieldCheck, TrendingUp, Calendar, ShoppingCart, Heart, Activity, Settings2, Trash2, Edit2, CheckCircle } from "lucide-react";
import { EyewearProduct, Booking, CartItem } from "../types";

interface AdminDashboardProps {
  products: EyewearProduct[];
  bookings: Booking[];
  salesCount: number;
  totalRevenue: number;
  onUpdatePrice: (prodId: string, newPrice: number) => void;
  onCancelBooking: (bookingId: string) => void;
}

export function AdminDashboard({
  products,
  bookings,
  salesCount,
  totalRevenue,
  onUpdatePrice,
  onCancelBooking,
}: AdminDashboardProps) {
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [newPriceValue, setNewPriceValue] = useState<number>(0);

  const handleStartEdit = (prod: EyewearProduct) => {
    setEditingProductId(prod.id);
    setNewPriceValue(prod.price);
  };

  const handleSaveEdit = (prodId: string) => {
    onUpdatePrice(prodId, newPriceValue);
    setEditingProductId(null);
  };

  return (
    <section id="admin" className="py-16 w-full relative">
      <div className="mx-auto w-full max-w-6xl px-4 relative z-10">
        
        {/* Border grid block */}
        <div className="rounded-[40px] border border-red-500/20 bg-neutral-950/80 p-8 md:p-12 backdrop-blur-3xl shadow-3xl space-y-8 relative overflow-hidden">
          
          {/* subtle warning cyber striping for secure command center */}
          <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-red-950 via-red-500/20 to-red-950 animate-pulse" />
          
          {/* Header Title */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-red-400 uppercase tracking-widest font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> SECURE ROOT PORTAL ACTIVE
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">YourVision Core Command</h2>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-red-950/20 border border-red-500/30 text-red-300 text-xs font-mono">
              ROLE: BRAND ADMINISTRATOR
            </div>
          </div>

          {/* Statistics Panels Grid (Animated Statistics / Admin dashboard metrics) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between text-neutral-400">
                <span className="text-xs font-light">Gross Platform Revenue</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-white font-mono">${totalRevenue}</div>
              <p className="text-[10px] text-neutral-500 font-light">+18.4% monthly cycle stream</p>
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between text-neutral-400">
                <span className="text-xs font-light">Digital Product Handovers</span>
                <ShoppingCart className="w-4 h-4 text-neutral-300" />
              </div>
              <div className="text-2xl font-extrabold text-white font-mono">{salesCount} discrete units</div>
              <p className="text-[10px] text-neutral-500 font-light">Includes high-grade custom lens options</p>
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between text-neutral-400">
                <span className="text-xs font-light">Stylist Consultations</span>
                <Calendar className="w-4 h-4 text-blue-400" />
              </div>
              <div className="text-2xl font-extrabold text-white font-mono">{bookings.length} reservations</div>
              <p className="text-[10px] text-neutral-500 font-light">Milan, Paris, Tokyo, NYC Lounges</p>
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between text-neutral-400">
                <span className="text-xs font-light">Tracking Status Indicator</span>
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
              </div>
              <div className="text-2xl font-extrabold text-emerald-400 font-mono">STABLE</div>
              <p className="text-[10px] text-neutral-500 font-light">Node latency: 9ms • TLS active</p>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
            
            {/* Active Bookings (Interactive reservation database) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <h3 className="text-lg font-bold text-white tracking-wide">Reserved Styling Audiences</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-neutral-300">
                  {bookings.length} Active Request{bookings.length !== 1 ? "s" : ""}
                </span>
              </div>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
                {bookings.length === 0 ? (
                  <div className="text-center py-12 text-sm text-neutral-500 font-light rounded-2xl border border-dashed border-white/5">
                    No active consultative custom slots requested.
                  </div>
                ) : (
                  bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] flex items-center justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-white">{booking.name}</div>
                        <p className="text-xs text-neutral-400 font-light">{booking.email}</p>
                        <div className="text-[10px] text-neutral-500 font-mono flex flex-wrap gap-x-2">
                          <span>STORE: <strong className="text-neutral-300">{booking.location}</strong></span>
                          <span>DATE: <strong className="text-neutral-300">{booking.date}</strong></span>
                          <span>TIME: <strong className="text-neutral-300">{booking.time}</strong></span>
                        </div>
                      </div>
                      <button
                        onClick={() => onCancelBooking(booking.id)}
                        className="p-2 rounded-lg bg-red-950/10 border border-red-900/30 text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-colors"
                        title="Cancel Booking Slot"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Inventory Pricing Engine (Admin price modifiers) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <h3 className="text-lg font-bold text-white tracking-wide">Luxe Inventory Catalogue</h3>
                <span className="text-xs text-neutral-500">Live price edit configuration</span>
              </div>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
                {products.map((p) => {
                  const isEditing = editingProductId === p.id;
                  return (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-bold text-white">{p.name}</div>
                        <p className="text-xs text-neutral-400 font-light truncate max-w-[170px] sm:max-w-xs">{p.material}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-neutral-400 font-mono">$</span>
                            <input
                              type="number"
                              value={newPriceValue}
                              onChange={(e) => setNewPriceValue(Math.max(0, parseInt(e.target.value) || 0))}
                              className="w-16 px-2 py-1 rounded bg-neutral-900 border border-white/20 text-xs text-white text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                            <button
                              onClick={() => handleSaveEdit(p.id)}
                              className="px-2 py-1 rounded bg-emerald-500 text-black text-[10px] font-bold hover:bg-emerald-400 transition-colors"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-extrabold text-neutral-300 font-mono">${p.price}</span>
                            <button
                              onClick={() => handleStartEdit(p)}
                              className="p-1.5 rounded bg-white/5 border border-white/10 text-neutral-400 hover:text-white transition-colors"
                              title="Edit Price"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
