import React, { useState } from "react";
import { Calendar, Clock, Smile, Sparkles, Send, CheckCircle } from "lucide-react";
import { TranslationSet } from "../types";

interface AppointmentFormProps {
  t: TranslationSet;
  onBook: (booking: {
    name: string;
    email: string;
    date: string;
    time: string;
    serviceType: string;
    location: string;
  }) => void;
}

export function AppointmentForm({ t, onBook }: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "2026-05-28",
    time: "14:00",
    serviceType: "In-Store Luxury Styling Session",
    location: "Milan Flagship",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const services = [
    "In-Store Luxury Styling Session",
    "Comprehensive Eyecare & Refraction Test",
    "Bespoke Titanium Chassis Fitting",
    "AI Virtual Styling Consultation (Digital)",
  ];

  const locations = [
    "Milan Flagship (Via Montenapoleone)",
    "Tokyo Flagship (Ginza)",
    "Paris Flagship (Faubourg Saint-Honoré)",
    "New York Flagship (Fifth Avenue)",
  ];

  const times = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setLoading(true);
    setTimeout(() => {
      onBook({
        name: formData.name,
        email: formData.email,
        date: formData.date,
        time: formData.time,
        serviceType: formData.serviceType,
        location: formData.location.split(" ")[0],
      });
      setLoading(false);
      setSuccess(true);
      // Reset form (except email coordinates)
      setFormData(prev => ({ ...prev, name: "", email: "" }));
    }, 1200);
  };

  return (
    <section id="booking" className="py-24 w-full relative">
      <div className="mx-auto w-full max-w-4xl px-4 relative z-10">
        
        {/* Container box */}
        <div className="rounded-[40px] border border-white/10 bg-black/40 backdrop-blur-3xl overflow-hidden shadow-2xl relative">
          
          {/* background visual patterns */}
          <div className="absolute top-0 left-0 w-full h-[5px] bg-gradient-to-r from-neutral-800 via-white/40 to-neutral-800" />
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-white/[0.02] blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12">
            
            {/* Promo Info Column (Left) */}
            <div className="md:col-span-5 p-8 md:p-12 bg-white/[0.02] border-r border-white/5 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500/20" /> VIP SERVICE CONCIERGE
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug">
                  Schedule <br />Your Consultation
                </h3>
                <p className="text-neutral-400 text-sm font-light leading-relaxed">
                  Unlock priority scheduling with an elite stylist in Milan, Paris, Tokyo, or New York. Custom refraction testing included free of charge with frame purchase.
                </p>
              </div>

              <div className="space-y-3 font-light text-neutral-400 text-xs text-left">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" /> Free 1-to-1 Style Profiling
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" /> Precision Refraction Assessment
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" /> Custom Titanium Mould Calibration
                </div>
              </div>
            </div>

            {/* Form Column (Right) */}
            <div className="md:col-span-7 p-8 md:p-12">
              {success ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xl font-bold text-white">Consulation Requested</h4>
                    <p className="text-sm text-neutral-400 font-light max-w-sm">
                      We've reserved your priority stylist slot! A styling concierge will contact you shortly with your private digital invitation credentials.
                    </p>
                  </div>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-4 px-5 py-2.5 rounded-xl bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-colors"
                  >
                    Request Another Slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h4 className="text-sm uppercase font-bold text-neutral-500 tracking-wider">
                    {t.sectionBooking}
                  </h4>

                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-300 font-medium">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jean-Luc Godard"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-300 font-medium">Your Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. luc@cinema.fr"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  {/* Service & Location Selection Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-neutral-300 font-medium">Bespoke Service</label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-xs text-white focus:outline-none focus:border-white/30"
                      >
                        {services.map((item) => (
                          <option key={item} value={item} className="bg-neutral-900 text-white">
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-neutral-300 font-medium">Select Flagship</label>
                      <select
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-xs text-white focus:outline-none focus:border-white/30"
                      >
                        {locations.map((item) => (
                          <option key={item} value={item} className="bg-neutral-900 text-white">
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date & Time Selection Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-neutral-300 font-medium flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> Preference Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-neutral-300 font-medium flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> Preference Time
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-xs text-white focus:outline-none"
                      >
                        {times.map((hour) => (
                          <option key={hour} value={hour} className="bg-neutral-900 text-white">
                            {hour}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-white text-black text-sm font-semibold hover:bg-neutral-200 active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    {loading ? (
                      <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Secure Exclusive Invitation
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
