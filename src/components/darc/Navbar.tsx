import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  X,
  Search,
  Moon,
  Sun,
  ChevronDown,
} from "lucide-react";
import { useCart } from "@/lib/CartContext";

interface NavbarProps {
  cartCount?: number;
}

export default function Navbar({ cartCount: propCartCount }: NavbarProps) {
  const { cartCount: contextCartCount } = useCart();
  const cartCount = propCartCount !== undefined ? propCartCount : contextCartCount;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    // Check system preference and localStorage
    const saved = localStorage.getItem("darkMode");
    const systemPrefers = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const initialDark = saved !== null ? JSON.parse(saved) : systemPrefers;
    setDarkMode(initialDark);
    document.documentElement.classList.toggle("dark", initialDark);
  }, []);

  const toggleDarkMode = () => {
    const newDark = !darkMode;
    setDarkMode(newDark);
    localStorage.setItem("darkMode", JSON.stringify(newDark));
    document.documentElement.classList.toggle("dark", newDark);
  };

  const navLinks = [
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  // Subfranchises of DARĆ AGAIN
  const subfranchises = [
    { 
      label: "PROWL BAE", 
      to: "/collections/prowl-bae", 
      description: "Timeless handbags & accessories",
      tagline: "The signature line"
    },
    { 
      label: "BE HOLIER", 
      to: "/be-holier", 
      description: "Elevated statement pieces",
      tagline: "For the extra luxe moments"
    },
    { 
      label: "ORDER AGAIN", 
      to: "/order-again", 
      description: "5-star treats & bundles",
      tagline: "Indulgent gifts"
    },
  ];

  const isLight = !scrolled && location.pathname === "/";

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-ink text-ivory/80 font-body text-[10px] tracking-[0.3em] uppercase text-center py-2.5 px-4">
        Free local delivery on orders over ₦50,000 · Worldwide Shipping
        Available 🌍
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "bg-ivory/97 backdrop-blur-md shadow-sm border-b border-taupe/30" : "bg-ivory/97 border-b border-taupe/30"}`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none group">
            <span className="font-heading text-lg md:text-xl tracking-[0.15em] text-ink group-hover:text-gold transition-colors duration-300">
              DARĆ AGAIN
            </span>
            <span className="text-[7px] tracking-[0.5em] uppercase text-gold/70 font-body">
              Timeless Elegance
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="relative">
              <button
                onClick={() => setBrandsOpen(!brandsOpen)}
                className={`font-body text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 pb-0.5 border-b flex items-center gap-1 ${
                  subfranchises.some((link) => location.pathname === link.to)
                    ? "text-gold border-gold"
                    : "text-ink/60 border-transparent hover:text-ink hover:border-ink/20"
                }`}
              >
                Shop{" "}
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${brandsOpen ? "rotate-180" : ""}`}
                />
              </button>
              {brandsOpen && (
                <div className="absolute top-full mt-2 bg-ivory dark:bg-card border border-taupe/30 dark:border-border rounded-md shadow-lg py-3 min-w-[280px] z-50">
                  {/* Header */}
                  <div className="px-4 pb-3 mb-2 border-b border-taupe/20 dark:border-border">
                    <p className="font-body text-[9px] tracking-[0.3em] uppercase text-gold/70">
                      Subfranchises of DARĆ AGAIN
                    </p>
                  </div>
                  {subfranchises.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="block px-4 py-3 hover:bg-taupe/10 dark:hover:bg-muted transition-colors"
                      onClick={() => setBrandsOpen(false)}
                    >
                      <div className="text-ink dark:text-foreground font-body text-[11px] tracking-[0.15em] uppercase font-medium">
                        {link.label}
                      </div>
                      <div className="text-ink/60 dark:text-muted-foreground/70 text-[10px] mt-0.5">
                        {link.description}
                      </div>
                      <div className="text-gold/60 dark:text-gold/70 text-[9px] italic mt-1">
                        {link.tagline}
                      </div>
                    </Link>
                  ))}
                  {/* View All Link */}
                  <div className="px-4 pt-2 mt-2 border-t border-taupe/10 dark:border-border">
                    <Link
                      to="/shop"
                      className="font-body text-[10px] tracking-[0.2em] uppercase text-ink/50 dark:text-muted-foreground/50 hover:text-gold transition-colors"
                      onClick={() => setBrandsOpen(false)}
                    >
                      View All Products →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-body text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 pb-0.5 border-b ${
                  location.pathname === link.to
                    ? "text-gold border-gold"
                    : "text-ink/60 border-transparent hover:text-ink hover:border-ink/20"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="relative group p-1 rounded-full hover:bg-taupe/10 transition-colors"
              aria-label="Toggle dark mode"
            >
              <AnimatePresence mode="wait">
                {darkMode ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-[18px] h-[18px] text-ink/70 group-hover:text-gold transition-colors" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-[18px] h-[18px] text-ink/70 group-hover:text-gold transition-colors" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
            <Link to="/cart" className="relative group">
              <ShoppingBag className="w-[18px] h-[18px] text-ink/70 group-hover:text-gold transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-ivory text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-body">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden text-ink/70 hover:text-gold transition-colors"
            >
              <Menu className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed inset-0 z-[60] bg-ivory flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-taupe/30">
              <span className="font-heading text-lg tracking-[0.15em] text-ink">
                DARĆ AGAIN
              </span>
              <button onClick={() => setMobileOpen(false)}>
                <X className="w-5 h-5 text-ink/60" />
              </button>
            </div>
            <div className="flex flex-col justify-center flex-1 px-8 gap-2">
              {/* Subfranchises Section */}
              <div className="mb-6">
                <div className="font-body text-[9px] tracking-[0.3em] uppercase text-gold/70 mb-3">Subfranchises of DARĆ AGAIN</div>
                {subfranchises.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (i + 1) * 0.07 }}
                  >
                    <Link
                      to={link.to}
                      className={`block font-body py-3 transition-colors border-b border-taupe/20 ${location.pathname === link.to ? "text-gold" : "text-ink hover:text-gold"}`}
                    >
                      <span className="font-heading text-2xl">{link.label}</span>
                      <span className="block font-body text-[11px] text-ink/50 dark:text-muted-foreground/50 mt-0.5">
                        {link.description}
                      </span>
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 4 * 0.07 }}
                >
                  <Link
                    to="/shop"
                    className="block font-body text-[11px] tracking-widest uppercase text-gold py-3"
                  >
                    View All Products →
                  </Link>
                </motion.div>
              </div>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (i + 6) * 0.07 }}
                >
                  <Link
                    to={link.to}
                    className={`block font-heading text-3xl py-3 transition-colors border-b border-taupe/20 ${location.pathname === link.to ? "text-gold" : "text-ink hover:text-gold"}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="px-8 pb-12 space-y-4">
              <p className="font-body text-xs text-ink/40 tracking-widest uppercase">
                Follow us
              </p>
              <div className="flex gap-5">
                <a
                  href="https://tiktok.com/@darcagain"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs tracking-widest uppercase text-ink/50 hover:text-gold transition-colors"
                >
                  TikTok
                </a>
                <a
                  href="https://www.instagram.com/shopdarcagain?igsh=am9lc2VrNnVqNTF1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs tracking-widest uppercase text-ink/50 hover:text-gold transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://wa.me/2348000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs tracking-widest uppercase text-ink/50 hover:text-gold transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
