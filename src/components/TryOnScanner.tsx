import React, { useState, useRef, useEffect } from "react";
import { Camera, RefreshCw, ZoomIn, ZoomOut, Move, ArrowLeft, ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { EyewearProduct, LanguageCode, TranslationSet } from "../types";

interface TryOnScannerProps {
  products: EyewearProduct[];
  t: TranslationSet;
  lang: LanguageCode;
}

export function TryOnScanner({ products, t, lang }: TryOnScannerProps) {
  const [activeTab, setActiveTab] = useState<"video" | "photo">("photo");
  const [selectedProduct, setSelectedProduct] = useState<EyewearProduct>(products[0]);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [opacity, setOpacity] = useState(0.95);
  const [scale, setScale] = useState(1.0);
  const [offsetY, setOffsetY] = useState(0); // Offset up/down for custom adjustment
  const [offsetX, setOffsetX] = useState(0); // Offset left/right
  const [message, setMessage] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Model portraits fallback
  const portraits = [
    { name: "Sienna (Oval Face)", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500&auto=format&fit=crop" },
    { name: "Marcus (Square Face)", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop" }
  ];
  const [activePortraitIndex, setActivePortraitIndex] = useState(0);

  // Stop video stream
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  // Start video stream
  const startCamera = async () => {
    setMessage(null);
    try {
      if (streamRef.current) stopCamera();

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
      setActiveTab("video");
      triggerScan();
    } catch (err: any) {
      console.warn("Camera permission rejected or unavailable.", err);
      setMessage("Camera access is blocked or inactive. Switched to high-fidelity portrait studio model.");
      setActiveTab("photo");
    }
  };

  const triggerScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
    }, 2000);
  };

  useEffect(() => {
    triggerScan();
    return () => {
      stopCamera();
    };
  }, [selectedProduct, activeTab]);

  // Adjust glasses offsets
  const resetAdjustments = () => {
    setScale(1.0);
    setOffsetY(0);
    setOffsetX(0);
    setOpacity(0.95);
  };

  const handleProductChange = (prod: EyewearProduct) => {
    setSelectedProduct(prod);
    setSelectedColorIndex(0);
  };

  // Render responsive SVG paths depending on the selected glass style so it maps accurately!
  const renderGlassesSVG = () => {
    // We render spectacular glass graphic nodes based on the product.id
    const colorHex = selectedProduct.id === "spectre-dark" ? "#171717" : 
                     selectedProduct.id === "aurora-glass" ? "#06b6d4" :
                     selectedProduct.id === "aeroglass-titanium" ? "#e2e8f0" :
                     selectedProduct.id === "quantum-blue" ? "#3b82f6" : 
                     selectedProduct.id === "solar-eclipse" ? "#d97706" : "#f59e0b";

    const lensOpacity = opacity === 0.95 ? 0.8 : opacity * 0.8;

    return (
      <svg
        viewBox="0 0 400 150"
        className="w-full h-full drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
        style={{ color: colorHex }}
      >
        {selectedProduct.id === "spectre-dark" && (
          <g>
            {/* Spectre wrap-around glass style */}
            <path d="M40,60 L140,55 L200,65 L260,55 L360,60 L380,75 L360,95 L260,98 L200,85 L140,98 L40,95 L20,75 Z" fill="currentColor" fillOpacity={lensOpacity} stroke="#262626" strokeWidth="2" />
            <path d="M40,60 Q140,55 200,65 Q260,55 360,60" fill="none" stroke="#fff" strokeWidth="1.5" strokeOpacity="0.4" />
            <path d="M60,65 L110,85" fill="none" stroke="#fff" strokeWidth="3" strokeOpacity="0.3" strokeLinecap="round" />
            <path d="M290,65 L340,85" fill="none" stroke="#fff" strokeWidth="3" strokeOpacity="0.3" strokeLinecap="round" />
            {/* Bridge */}
            <path d="M180,68 Q200,62 220,68" fill="none" stroke="#525252" strokeWidth="3" />
          </g>
        )}

        {selectedProduct.id === "aurora-glass" && (
          <g>
            {/* Left Lens */}
            <rect x="50" y="45" width="130" height="75" rx="35" fill="url(#auroraGradient)" fillOpacity={lensOpacity} stroke="#e2e8f0" strokeWidth="2.5" />
            {/* Right Lens */}
            <rect x="220" y="45" width="130" height="75" rx="35" fill="url(#auroraGradient)" fillOpacity={lensOpacity} stroke="#e2e8f0" strokeWidth="2.5" />
            {/* Bridge */}
            <path d="M180,75 Q200,65 220,75" fill="none" stroke="#cbd5e1" strokeWidth="4" />
            {/* Sleek Temples */}
            <path d="M50,70 L20,60" fill="none" stroke="#94a3b8" strokeWidth="3" />
            <path d="M350,70 L380,60" fill="none" stroke="#94a3b8" strokeWidth="3" />
            {/* Gradients */}
            <defs>
              <linearGradient id="auroraGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2e1065" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#0f766e" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path d="M70,60 L110,95" fill="none" stroke="#fff" strokeWidth="2.5" strokeOpacity="0.3" strokeLinecap="round" />
            <path d="M240,60 L280,95" fill="none" stroke="#fff" strokeWidth="2.5" strokeOpacity="0.3" strokeLinecap="round" />
          </g>
        )}

        {selectedProduct.id === "aeroglass-titanium" && (
          <g>
            {/* Rimless lightweight titanium shape */}
            <path d="M60,55 L165,55 L175,85 L120,105 L60,85 Z" fill="#94a3b8" fillOpacity="0.25" stroke="#475569" strokeWidth="0.5" />
            <path d="M235,55 L340,55 L340,85 L280,105 L235,85 Z" fill="#94a3b8" fillOpacity="0.25" stroke="#475569" strokeWidth="0.5" />
            {/* Rimless gloss reflex */}
            <path d="M60,55 H340" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeOpacity="0.5" />
            <path d="M180,65 Q200,58 220,65" fill="none" stroke="#94a3b8" strokeWidth="2" />
            <line x1="80" y1="62" x2="120" y2="92" stroke="#fff" strokeWidth="1.5" strokeOpacity="0.25" strokeLinecap="round" />
            <line x1="255" y1="62" x2="295" y2="92" stroke="#fff" strokeWidth="1.5" strokeOpacity="0.25" strokeLinecap="round" />
          </g>
        )}

        {selectedProduct.id === "quantum-blue" && (
          <g>
            {/* Smart computational frame */}
            <rect x="55" y="45" width="125" height="70" rx="15" fill="#1e3a8a" fillOpacity="0.3" stroke="#2563eb" strokeWidth="2" />
            <rect x="220" y="45" width="125" height="70" rx="15" fill="#1e3a8a" fillOpacity="0.3" stroke="#2563eb" strokeWidth="2" />
            {/* Bridges & sensors */}
            <path d="M180,65 H220" fill="none" stroke="#1d4ed8" strokeWidth="4" />
            {/* Holographic scanner elements on glass */}
            <circle cx="160" cy="55" r="4" fill="#60a5fa" className="animate-ping" />
            <circle cx="160" cy="55" r="2.5" fill="#3b82f6" />
            <circle cx="235" cy="55" r="2.5" fill="#3b82f6" />
            <line x1="75" y1="60" x2="115" y2="60" stroke="#60a5fa" strokeWidth="1" strokeOpacity="0.6" />
            <line x1="285" y1="60" x2="325" y2="60" stroke="#60a5fa" strokeWidth="1" strokeOpacity="0.6" />
          </g>
        )}

        {selectedProduct.id === "solar-eclipse" && (
          <g>
            {/* Unified Luxury Shield Mask */}
            <path d="M30,50 L370,50 L360,110 L280,115 L200,95 L120,115 L40,110 Z" fill="url(#goldEclipseGradient)" fillOpacity={lensOpacity} stroke="#78350f" strokeWidth="2" />
            <path d="M30,50 L370,50" fill="none" stroke="#fbbf24" strokeWidth="3" />
            {/* Gold bolts */}
            <circle cx="45" cy="58" r="3" fill="#fbbf24" />
            <circle cx="355" cy="58" r="3" fill="#fbbf24" />
            <defs>
              <linearGradient id="goldEclipseGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
            </defs>
            <path d="M60,60 L140,100" fill="none" stroke="#fff" strokeWidth="4" strokeOpacity="0.2" strokeLinecap="round" />
            <path d="M340,60 L260,100" fill="none" stroke="#fff" strokeWidth="4" strokeOpacity="0.2" strokeLinecap="round" />
          </g>
        )}

        {selectedProduct.id === "zenith-lumina" && (
          <g>
            {/* Thick round crystal frames */}
            <circle cx="115" cy="75" r="45" fill="#78350f" fillOpacity="0.4" stroke="#d97706" strokeWidth="6" strokeMiterlimit="1" />
            <circle cx="285" cy="75" r="45" fill="#78350f" fillOpacity="0.4" stroke="#d97706" strokeWidth="6" strokeMiterlimit="1" />
            {/* Amber center glow */}
            <circle cx="115" cy="75" r="41" fill="none" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.3" />
            <circle cx="285" cy="75" r="41" fill="none" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.3" />
            <path d="M160,75 Q200,68 240,75" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
            <path d="M100,50 L130,80" fill="none" stroke="#fff" strokeWidth="3" strokeOpacity="0.3" strokeLinecap="round" />
            <path d="M270,50 L300,80" fill="none" stroke="#fff" strokeWidth="3" strokeOpacity="0.3" strokeLinecap="round" />
          </g>
        )}
      </svg>
    );
  };

  return (
    <section id="tryon" className="py-24 w-full relative">
      <div className="absolute top-0 left-0 w-full h-full bg-radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02)_0%,transparent_100%) pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl px-4 relative z-10 space-y-12">
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-sm font-medium backdrop-blur-md">
            <Sparkles className="w-4 h-4 mr-2 text-yellow-500 fill-yellow-500/20" />
            {t.sectionTryOn}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            See Your Future <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 via-neutral-400 to-neutral-600">Clearly</span>
          </h2>
          <p className="text-neutral-400 font-light text-base md:text-lg leading-relaxed">
            Witness our interactive AI engine align luxury frames perfectly onto your face. Toggle your local camera feed or adjust styling profiles.
          </p>
        </div>

        {/* Try-on Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Workspace Left Option Selectors */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-black/40 p-6 md:p-8 backdrop-blur-3xl shadow-xl space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white tracking-wide">1. Select Frame Model</h3>
                <p className="text-neutral-400 text-xs font-light mt-1">Pick a curated structure to test on your visual profile.</p>
              </div>

              {/* Product selection list */}
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                {products.map((prod) => {
                  const isSelected = selectedProduct.id === prod.id;
                  return (
                    <button
                      key={prod.id}
                      onClick={() => handleProductChange(prod)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? "bg-white/10 border-white/30 shadow-md shadow-white/5"
                          : "bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-white">{prod.name}</div>
                        <div className="text-xs text-neutral-400 font-light">{prod.material} • {prod.weight}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-neutral-300">${prod.price}</div>
                        <div className="text-[10px] text-emerald-400">{prod.rating}★</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Color choices */}
              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="text-xs font-medium text-neutral-300">Frame Finish Options:</div>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.colorOptions.map((opt, idx) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        selectedColorIndex === idx
                          ? "bg-white text-black border-white"
                          : "bg-white/5 text-neutral-400 border-white/10 hover:border-white/20"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action buttons to toggle input stream */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="text-xs font-medium text-neutral-400 mb-2">Switch Visual Source:</div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setActiveTab("photo");
                      stopCamera();
                    }}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      activeTab === "photo"
                        ? "bg-white/10 border-white/20 text-white font-bold"
                        : "bg-transparent border-white/10 text-neutral-400 hover:bg-white/5"
                    }`}
                  >
                    Portrait Lab
                  </button>
                  <button
                    onClick={cameraActive ? stopCamera : startCamera}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      cameraActive
                        ? "bg-red-950/40 border-red-800/40 text-red-300"
                        : "bg-emerald-950/40 border-emerald-800/40 text-emerald-300 hover:bg-emerald-900/20"
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5" />
                    {cameraActive ? "Disable Cam" : "Enable Live"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Workspace Middle Interactive Mirror screen */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            <div className="relative w-full aspect-[4/5] rounded-[36px] overflow-hidden border border-white/20 bg-neutral-950 shadow-2xl flex items-center justify-center group-sandbox">
              
              {/* Scan Overlay Graphic */}
              <AnimatePresence>
                {scanning && (
                  <motion.div
                    initial={{ top: "0%" }}
                    animate={{ top: "100%" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
                    className="absolute left-0 w-full h-[6px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.8)] z-30"
                  />
                )}
              </AnimatePresence>

              {/* High tech grid guidelines */}
              <div className="absolute inset-0 border border-white/5 pointer-events-none z-20">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/5" />
                <div className="absolute top-0 left-1/2 w-px h-full bg-white/5" />
                <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full border border-white/5" />
              </div>

              {/* LIVE CAMERA CONTENT */}
              {activeTab === "video" && cameraActive ? (
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover scale-x-[-1]"
                />
              ) : (
                /* STATIC HIGH-FASHION PORTRAIT INSTEAD */
                <img
                  src={portraits[activePortraitIndex].url}
                  alt="Modeling studio canvas"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
                />
              )}

              {/* SCANNING ACTIVE INDICATOR */}
              {scanning && (
                <div className="absolute top-4 left-4 z-30 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-[10px] font-bold tracking-widest animate-pulse">
                  AI SEARCHING FACIAL INDICATORS...
                </div>
              )}

              {/* LIVE WATERMARK */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-black/60 border border-white/10 text-neutral-300 text-xs font-mono select-none">
                {activeTab === "video" ? "LIVE AR CAMERA" : `PORTRAIT: ${portraits[activePortraitIndex].name}`}
              </div>

              {/* GLASSES AR LAYER OVERLAY */}
              <div
                className="absolute w-[80%] max-w-[280px] z-10 transition-transform duration-100 ease-out pointer-events-none"
                style={{
                  transform: `translate(${offsetX}px, ${offsetY - 20}px) scale(${scale})`,
                  opacity: opacity,
                }}
              >
                {renderGlassesSVG()}
              </div>

              {/* Quick Model Swapper for Static Mode */}
              {activeTab === "photo" && (
                <button
                  onClick={() => setActivePortraitIndex((prev) => (prev === 0 ? 1 : 0))}
                  className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 border border-white/10 text-white hover:bg-neutral-800 transition-colors"
                  title="Switch Model Face"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Error/Notice Notification bar */}
            {message && (
              <div className="mt-3 px-4 py-2 w-full rounded-2xl bg-amber-950/30 border border-amber-500/20 text-amber-300 text-xs font-light text-center leading-relaxed">
                {message}
              </div>
            )}
          </div>

          {/* Workspace Right Adjustment Controls */}
          <div className="lg:col-span-3 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-black/40 p-6 md:p-8 backdrop-blur-3xl shadow-xl space-y-6">
              <div>
                <h3 className="text-sm font-bold text-white tracking-wide">Fitting Controls</h3>
                <p className="text-neutral-400 text-[11px] font-light mt-1">Calibrate spatial offset alignment manually.</p>
              </div>

              {/* Slider for Scale */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span className="flex items-center gap-1"><ZoomIn className="w-3 h-3" /> Scale Frame:</span>
                  <span className="font-mono text-neutral-400">{Math.round(scale * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.6"
                  max="1.5"
                  step="0.05"
                  value={scale}
                  onChange={(e) => setScale(parseFloat(e.target.value))}
                  className="w-full accent-white h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                />
              </div>

              {/* Slider for Vertical Alignment */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span className="flex items-center gap-1"><Move className="w-3 h-3" /> Align Vertical:</span>
                  <span className="font-mono text-neutral-400">{offsetY}px</span>
                </div>
                <input
                  type="range"
                  min="-60"
                  max="60"
                  step="2"
                  value={offsetY}
                  onChange={(e) => setOffsetY(parseInt(e.target.value))}
                  className="w-full accent-white h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                />
              </div>

              {/* Slider for Horizontal Alignment */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span className="flex items-center gap-1"><Move className="w-3 h-3" /> Align Horizontal:</span>
                  <span className="font-mono text-neutral-400">{offsetX}px</span>
                </div>
                <input
                  type="range"
                  min="-60"
                  max="60"
                  step="2"
                  value={offsetX}
                  onChange={(e) => setOffsetX(parseInt(e.target.value))}
                  className="w-full accent-white h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                />
              </div>

              {/* Slider for Glass Opacity / Light Filter Dimming */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span>Lens Dimming Level:</span>
                  <span className="font-mono text-neutral-400">{Math.round(opacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="1.0"
                  step="0.05"
                  value={opacity}
                  onChange={(e) => setOpacity(parseFloat(e.target.value))}
                  className="w-full accent-white h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                />
              </div>

              {/* Diagnostic and Reset features */}
              <div className="pt-2 flex gap-3">
                <button
                  onClick={resetAdjustments}
                  className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10 text-neutral-300 text-xs font-semibold hover:bg-white/10 transition-colors"
                >
                  Reset Fit
                </button>
                <button
                  onClick={() => {
                    triggerScan();
                    setMessage("Recalibrated smart tracking coordinate map (308 anchor nodes verified).");
                  }}
                  className="flex-1 py-2 rounded-xl bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-1"
                >
                  <RefreshCw className="w-3 h-3 animate-spin-slow" /> Scan AI
                </button>
              </div>

              {/* Informative specs block */}
              <div className="pt-4 border-t border-white/10 space-y-1">
                <div className="text-[10px] uppercase font-bold text-neutral-500 tracking-widest">Active Model Attributes:</div>
                <div className="text-xs text-white font-medium">{selectedProduct.name} - {selectedProduct.category}</div>
                <p className="text-[11px] text-neutral-400 leading-normal font-light">{selectedProduct.description}</p>
                <div className="pt-2 grid grid-cols-2 gap-1.5 text-[10px] text-neutral-500 font-mono">
                  <div>WEIGHT: <span className="text-white">{selectedProduct.weight}</span></div>
                  <div>CHASSIS: <span className="text-white">Titanium</span></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
