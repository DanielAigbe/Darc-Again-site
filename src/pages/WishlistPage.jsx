import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ChevronRight,
  ArrowRight,
  Package,
  Globe,
  MessageCircle,
} from "lucide-react";
import Navbar from "../components/darc/Navbar";
import Footer from "../components/darc/Footer";
import ProductCard from "../components/darc/ProductCard";
import { useCart } from "@/lib/CartContext";

/**
 * WishlistPage - Saved items page for DARĆ AGAIN
 *
 * Features:
 * - Grid of saved/wishlisted products
 * - Move to cart functionality
 * - Remove from wishlist
 * - Empty wishlist state
 * - Dark mode support via .dark class on html
 *
 * Integrates with:
 * - CartContext for wishlist state
 * - ProductCard for displaying items
 */

export default function WishlistPage() {
  const navigate = useNavigate();
  const { wishlistItems, moveToCart, removeFromWishlist, isInCart } = useCart();

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  // Empty wishlist state
  if (wishlistItems.length === 0) {
    return (
      <div className="bg-ivory dark:bg-background min-h-screen">
        <Navbar />

        <div className="pt-32 pb-24 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto text-center"
          >
            {/* Empty wishlist illustration */}
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-taupe/10 flex items-center justify-center">
              <Heart className="w-12 h-12 text-taupe/40" />
            </div>

            <h1 className="font-heading text-3xl md:text-4xl text-ink dark:text-foreground mb-4">
              Your wishlist is empty...
            </h1>
            <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground mb-10 leading-relaxed">
              Save pieces you love by clicking the{" "}
              <Heart className="w-4 h-4 inline text-gold" /> heart icon. They'll
              wait for you here.
            </p>

            <div className="space-y-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 bg-ink dark:bg-foreground text-ivory dark:text-background px-8 py-4 font-body text-[11px] tracking-[0.3em] uppercase hover:bg-ink/85 transition-colors"
              >
                Explore Collections <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Features section */}
        <div className="max-w-4xl mx-auto px-4 pb-20">
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              {
                icon: Globe,
                label: "Worldwide Shipping",
                desc: "Lagos to London 🌍",
              },
              {
                icon: Package,
                label: "Luxury Packaging",
                desc: "Every order = gift",
              },
              {
                icon: Heart,
                label: "Save Your Favorites",
                desc: "Heart to save items",
              },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="space-y-2">
                <Icon className="w-5 h-5 mx-auto text-gold/60" />
                <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground">
                  {label}
                </p>
                <p className="font-body text-[9px] text-ink/30 dark:text-muted-foreground/50">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-ivory dark:bg-background min-h-screen">
      <Navbar />

      <main className="pt-24 pb-20">
        {/* Hero Title Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-7xl mx-auto px-4 md:px-8 mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Heart className="w-6 h-6 text-gold" />
            <h1 className="font-heading text-4xl md:text-5xl text-ink dark:text-foreground">
              Saved for Later
            </h1>
          </div>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 text-center tracking-wide">
            {wishlistItems.length} piece{wishlistItems.length !== 1 ? "s" : ""}{" "}
            you're dreaming about
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 mt-4 font-body text-[10px] tracking-widest uppercase text-ink/30 dark:text-muted-foreground/50">
            <Link to="/shop" className="hover:text-gold transition-colors">
              Shop
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-ink dark:text-foreground">Wishlist</span>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Wishlist Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {wishlistItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-4"
              >
                {/* Product Image */}
                <Link to={`/product/${item.id}`} className="block mb-4">
                  <div className="aspect-[3/4] bg-muted overflow-hidden mb-3">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-secondary flex items-center justify-center">
                        <ShoppingBag className="w-10 h-10 text-taupe/40" />
                      </div>
                    )}
                  </div>
                  <p className="font-body text-[9px] tracking-[0.3em] uppercase text-gold/70 mb-1">
                    {item.collection}
                  </p>
                  <h3 className="font-heading text-[15px] text-ink dark:text-foreground leading-snug mb-1 line-clamp-2">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-ink/50 dark:text-muted-foreground">
                    ₦{item.price_ngn?.toLocaleString()}
                  </p>
                </Link>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => moveToCart(item)}
                    className="flex-1 bg-ink dark:bg-foreground text-ivory dark:text-background py-3 font-body text-[10px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-ink/85 dark:hover:bg-foreground/85 transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Move to Cart
                  </button>
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="p-3 border border-taupe/30 dark:border-border hover:border-red-400 hover:text-red-500 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Already in cart badge */}
                {isInCart(item.id, item.colors?.[0]) && (
                  <p className="font-body text-[10px] text-green-600 mt-2 text-center">
                    ✓ Already in your cart
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Continue Shopping */}
          <div className="mt-12 pt-8 border-t border-taupe/20 dark:border-border text-center">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 border border-taupe/40 text-ink dark:text-foreground px-8 py-4 font-body text-[11px] tracking-[0.25em] uppercase hover:border-gold hover:text-gold transition-colors"
            >
              Continue Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* DM Note */}
          <div className="mt-16 pt-8 border-t border-taupe/10 dark:border-border text-center">
            <p className="font-body text-[11px] text-ink/40 dark:text-muted-foreground/50 mb-4">
              Want something custom? DM us for bespoke orders ✨
            </p>
            <a
              href="https://wa.me/2348000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-[10px] tracking-widest uppercase text-gold hover:text-gold/80 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Message @ms.wonu
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
