import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Heart, Shield, Globe, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageCode } from '../../types';

interface NavbarProps {
  lang: LanguageCode;
  onLangChange: (code: LanguageCode) => void;
  themeMode: "dark" | "light";
  onThemeChange: () => void;
  cartCount: number;
  onCartClick: () => void;
  wishlistCount: number;
  onWishlistClick: () => void;
  adminOpen: boolean;
  onAdminToggle: () => void;
}

export function Navbar({
  lang,
  onLangChange,
  themeMode,
  onThemeChange,
  cartCount,
  onCartClick,
  wishlistCount,
  onWishlistClick,
  adminOpen,
  onAdminToggle,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languageLabels: Record<LanguageCode, string> = {
    en: "EN",
    fr: "FR",
    jp: "JP",
    it: "IT"
  };

  const navLinks = [
    { label: lang === "fr" ? "Modèles" : lang === "jp" ? "コレクション" : "Collection", href: "#products" },
    { label: lang === "fr" ? "Scanner IA" : lang === "jp" ? "AI試着" : "AI Try-On", href: "#tryon" },
    { label: lang === "fr" ? "Boutiques" : lang === "jp" ? "サロン" : "Salons", href: "#locator" },
    { label: lang === "fr" ? "Rendez-vous" : lang === "jp" ? "予約" : "Booking", href: "#booking" }
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-500 ${scrolled ? 'top-2 md:top-4' : ''}`}
    >
      {/* Main Top Bar */}
      <div className={`flex items-center justify-between px-4 md:px-6 py-3 md:py-4 rounded-full border backdrop-blur-xl shadow-2xl transition-all duration-500 ${
        themeMode === "dark" 
          ? "bg-black/55 border-white/10 shadow-black/60" 
          : "bg-white/70 border-neutral-200 shadow-neutral-300/40 text-neutral-900"
      }`}>
        
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-2 select-none">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neutral-200 via-neutral-500 to-black flex items-center justify-center shadow">
            <div className={`w-3.5 h-3.5 rounded-full ${themeMode === "dark" ? "bg-black" : "bg-white"}`} />
          </div>
          <span className={`font-extrabold tracking-tight text-base sm:text-lg ${themeMode === "dark" ? "text-white" : "text-black"}`}>
            {lang === "fr" ? "VotreVision" : lang === "it" ? "VostraVisione" : "YourVision"}
          </span>
        </div>

        {/* Center/Middle section: Anchor Links (Desktop Only - lg and above) */}
        <div className="hidden lg:flex items-center gap-7 text-xs uppercase font-bold tracking-wide">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className={`relative transition-colors duration-300 ${
                themeMode === "dark" ? "text-neutral-400 hover:text-white" : "text-neutral-500 hover:text-black"
              } group`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full rounded-full ${
                themeMode === "dark" ? "bg-white" : "bg-black"
              }`} />
            </a>
          ))}
        </div>

        {/* Right: Quick actions toolbar (Desktop Only - lg and above) */}
        <div className="hidden lg:flex items-center gap-2 lg:gap-4">
          
          {/* Admin Command Center trigger */}
          <button
            onClick={onAdminToggle}
            className={`p-2 rounded-full border transition-all ${
              adminOpen 
                ? "bg-red-500/20 border-red-500/30 text-red-400"
                : themeMode === "dark"
                  ? "bg-white/5 border-white/10 hover:bg-white/15 text-neutral-300"
                  : "bg-neutral-100 border-neutral-200 hover:bg-neutral-200 text-neutral-700"
            }`}
            title="Core Command Center"
          >
            <Shield className="w-4 h-4" />
          </button>

          {/* Theme mode toggle */}
          <button
            onClick={onThemeChange}
            className={`p-2 rounded-full border transition-all ${
              themeMode === "dark"
                ? "bg-white/5 border-white/10 hover:bg-white/15 text-neutral-300"
                : "bg-neutral-100 border-neutral-200 hover:bg-neutral-200 text-neutral-700"
            }`}
            title="Visual Filter Swapper"
          >
            {themeMode === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language selector menu */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className={`p-2 rounded-full border flex items-center gap-1.5 transition-all text-xs font-bold leading-none ${
                themeMode === "dark"
                  ? "bg-white/5 border-white/10 hover:bg-white/15 text-neutral-300"
                  : "bg-neutral-100 border-neutral-200 hover:bg-neutral-200 text-neutral-700"
              }`}
              title="Translator Module"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{languageLabels[lang]}</span>
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className={`absolute right-0 mt-2 p-2 w-28 rounded-2xl border shadow-xl flex flex-col gap-1 z-[100] ${
                    themeMode === "dark" 
                      ? "bg-neutral-900 border-white/10 text-white" 
                      : "bg-white border-neutral-200 text-neutral-800"
                  }`}
                >
                  {(["en", "fr", "jp", "it"] as LanguageCode[]).map((code) => (
                    <button
                      key={code}
                      onClick={() => {
                        onLangChange(code);
                        setLangMenuOpen(false);
                      }}
                      className={`text-left text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                        lang === code
                          ? themeMode === "dark" ? "bg-white/10 text-white" : "bg-neutral-100 text-black"
                          : themeMode === "dark" ? "hover:bg-white/5 text-neutral-400" : "hover:bg-neutral-50 text-neutral-500"
                      }`}
                    >
                      {code === "en" ? "English" : code === "fr" ? "Français" : code === "jp" ? "日本語" : "Italiano"}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Wishlist Icon */}
          <button
            onClick={onWishlistClick}
            className={`p-2 rounded-full border relative transition-all ${
              themeMode === "dark"
                ? "bg-white/5 border-white/10 hover:bg-white/15 text-neutral-300"
                : "bg-neutral-100 border-neutral-200 hover:bg-neutral-200 text-neutral-700"
            }`}
            title="Wishlist Storage"
          >
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-red-500 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center leading-none">
                {wishlistCount}
              </span>
            )}
            <Heart className="w-4 h-4" />
          </button>

          {/* Cart Icon */}
          <button
            onClick={onCartClick}
            className={`p-2 rounded-full border relative transition-all ${
              themeMode === "dark"
                ? "bg-white/5 border-white/10 hover:bg-white/15 text-neutral-300"
                : "bg-neutral-100 border-neutral-200 hover:bg-neutral-200 text-neutral-700"
            }`}
            title="Checkout Cart"
          >
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-white text-black text-[9px] font-extrabold rounded-full flex items-center justify-center leading-none shadow border border-neutral-300">
                {cartCount}
              </span>
            )}
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>


        {/* Mobile Toolbar (Tablet & Mobile only - lg:hidden) */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2.5">
          {/* Wishlist Icon */}
          <button
            onClick={onWishlistClick}
            className={`p-2 rounded-full border relative transition-all ${
              themeMode === "dark"
                ? "bg-white/5 border-white/10 hover:bg-white/15 text-neutral-300"
                : "bg-neutral-100 border-neutral-200 hover:bg-neutral-200 text-neutral-700"
            }`}
          >
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-red-500 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center leading-none">
                {wishlistCount}
              </span>
            )}
            <Heart className="w-4 h-4" />
          </button>

          {/* Cart Icon */}
          <button
            onClick={onCartClick}
            className={`p-2 rounded-full border relative transition-all ${
              themeMode === "dark"
                ? "bg-white/5 border-white/10 hover:bg-white/15 text-neutral-300"
                : "bg-neutral-100 border-neutral-200 hover:bg-neutral-200 text-neutral-700"
            }`}
          >
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-red-500 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
            <ShoppingCart className="w-4 h-4" />
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-full border transition-all ${
              themeMode === "dark"
                ? "bg-white/5 border-white/10 text-neutral-300 hover:bg-white/15"
                : "bg-neutral-100 border-neutral-200 text-neutral-700 hover:bg-neutral-250"
            }`}
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu (Slide Down Overlay) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`lg:hidden w-full mt-3 overflow-hidden rounded-3xl border p-5 flex flex-col gap-5 backdrop-blur-3xl shadow-2xl ${
              themeMode === "dark"
                ? "bg-black/90 border-white/10 text-white shadow-black/80"
                : "bg-white/95 border-neutral-200 text-neutral-900 shadow-neutral-300/60"
            }`}
          >
            {/* Scroll Anchor Links */}
            <div className="flex flex-col gap-3.5 text-xs sm:text-sm uppercase font-extrabold tracking-wider pl-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`py-1 transition-colors duration-300 ${
                    themeMode === "dark" ? "text-neutral-400 hover:text-white" : "text-neutral-500 hover:text-black"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className={`h-[1px] w-full ${themeMode === "dark" ? "bg-white/10" : "bg-neutral-200"}`} />

            {/* Config System Settings */}
            <div className="flex flex-col gap-4">
              
              {/* Theme Selector Accent */}
              <div className="flex items-center justify-between pl-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Appearance</span>
                <button
                  onClick={onThemeChange}
                  className={`px-3 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all ${
                    themeMode === "dark"
                      ? "bg-white/5 border-white/10 text-neutral-200"
                      : "bg-neutral-100 border-neutral-200 text-neutral-700"
                  }`}
                >
                  {themeMode === "dark" ? (
                    <>
                      <Sun className="w-3.5 h-3.5" />
                      <span>Solar / Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5" />
                      <span>Cosmic / Dark</span>
                    </>
                  )}
                </button>
              </div>

              {/* Language Chip Selector */}
              <div className="flex flex-col gap-2 pl-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Select Language</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {(["en", "fr", "jp", "it"] as LanguageCode[]).map((code) => (
                    <button
                      key={code}
                      onClick={() => onLangChange(code)}
                      className={`text-center py-1.5 rounded-xl text-[10px] font-bold transition-all border ${
                        lang === code
                          ? themeMode === "dark"
                            ? "bg-white text-black border-white"
                            : "bg-black text-white border-black"
                          : themeMode === "dark"
                            ? "bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10"
                            : "bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100"
                      }`}
                    >
                      {languageLabels[code]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Security Admin Panel Toggle */}
              <div className="flex items-center justify-between pl-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Security Hub</span>
                <button
                  onClick={() => {
                    onAdminToggle();
                    setIsOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded-full border text-[10px] font-bold flex items-center gap-1.5 transition-all ${
                    adminOpen
                      ? "bg-red-500/20 border-red-500/30 text-red-400"
                      : themeMode === "dark"
                        ? "bg-white/5 border-white/10 text-neutral-200"
                        : "bg-neutral-100 border-neutral-200 text-neutral-700"
                  }`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>{adminOpen ? "Disable Panel" : "Enable Panel"}</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
