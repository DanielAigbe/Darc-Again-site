import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Eye, X, Check, Heart } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export default function ProductCard({ product, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart, isInCart, addToWishlist, isInWishlist, removeFromWishlist } = useCart();

  const productInCart = isInCart(product.id, product.colors?.[0]);
  const productInWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, product.colors?.[0] || null);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (productInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.7,
          delay: index * 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Link to={`/product/${product.id}`}>
          <div className="relative overflow-hidden bg-muted aspect-[3/4] mb-4">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div className="w-full h-full bg-secondary flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-taupe/40" />
              </div>
            )}

            {/* Wishlist Heart Icon */}
            <button
              onClick={handleToggleWishlist}
              className={`absolute top-3 right-3 p-2 transition-all z-10 ${
                productInWishlist 
                  ? 'text-red-500' 
                  : 'text-ivory/70 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${productInWishlist ? 'fill-current' : ''}`} />
            </button>

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {product.is_new && (
                <span className="bg-ink text-ivory font-body text-[9px] tracking-[0.2em] uppercase px-2.5 py-1">
                  New
                </span>
              )}
              {product.is_leopard && (
                <span className="bg-gold text-ink font-body text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 font-semibold">
                  Rare 💎
                </span>
              )}
              {product.stock_status === "Low Stock" && (
                <span className="bg-blush text-ink/70 font-body text-[9px] tracking-[0.2em] uppercase px-2.5 py-1">
                  Almost Gone
                </span>
              )}
              {product.stock_status === "Pre-Order" && (
                <span className="border border-gold text-gold font-body text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 bg-ink/60">
                  Pre-Order
                </span>
              )}
            </div>

            {/* Hover Overlay */}
            <div
              className={`absolute inset-0 bg-ink/50 backdrop-blur-[1px] flex flex-col items-center justify-center gap-3 transition-all duration-400 ${hovered ? "opacity-100" : "opacity-0"}`}
            >
              <div className="flex flex-col items-center gap-1 mb-1">
                <span className="font-heading text-2xl text-ivory font-medium">
                  ₦{product.price_ngn?.toLocaleString()}
                </span>
                {product.price_usd && (
                  <span className="font-body text-[11px] text-ivory/60">
                    (~${product.price_usd} USD)
                  </span>
                )}
              </div>
              <button
                onClick={handleAddToCart}
                disabled={productInCart}
                className={`bg-gold text-ink font-body text-[10px] tracking-[0.25em] uppercase px-7 py-2.5 font-semibold transition-colors flex items-center gap-2 ${
                  added || productInCart 
                    ? "bg-green-600 text-ivory cursor-default" 
                    : "hover:bg-gold-light"
                }`}
              >
                {added || productInCart ? (
                  <>
                    <Check className="w-3 h-3" /> In Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3 h-3" /> Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={handleQuickView}
                className="font-body text-[10px] tracking-wider uppercase text-ivory/60 flex items-center gap-1.5 mt-1 hover:text-ivory transition-colors"
              >
                <Eye className="w-3 h-3" /> Quick View
              </button>
            </div>
          </div>

          <div className="px-0.5">
            <p className="font-body text-[9px] tracking-[0.3em] uppercase text-gold/80 mb-1">
              {product.collection} · {product.style}
            </p>
            <h3 className="font-heading text-[15px] text-foreground font-medium leading-snug mb-1.5">
              {product.name}
            </h3>
            <p className="font-body text-sm text-foreground/50">
              ₦{product.price_ngn?.toLocaleString()}
            </p>
          </div>
        </Link>
      </motion.div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={() => setQuickViewOpen(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative bg-ivory dark:bg-card w-full max-w-3xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setQuickViewOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-ink/10 hover:bg-ink/20 transition-colors"
              >
                <X className="w-5 h-5 text-ink" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Product Image */}
                <div className="aspect-square bg-muted">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-secondary flex items-center justify-center">
                      <ShoppingBag className="w-16 h-16 text-taupe/40" />
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6 md:p-8 flex flex-col">
                  <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold/70 mb-2">
                    {product.collection} · {product.style}
                  </p>
                  <h2 className="font-heading text-2xl md:text-3xl text-ink dark:text-foreground mb-4">
                    {product.name}
                  </h2>

                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="font-heading text-2xl text-gold">
                      ₦{product.price_ngn?.toLocaleString()}
                    </span>
                    {product.price_usd && (
                      <span className="font-body text-sm text-ink/40">
                        (~${product.price_usd} USD)
                      </span>
                    )}
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.is_new && (
                      <span className="bg-ink text-ivory font-body text-[9px] tracking-[0.2em] uppercase px-2.5 py-1">
                        New
                      </span>
                    )}
                    {product.is_leopard && (
                      <span className="bg-gold text-ink font-body text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 font-semibold">
                        Rare 💎
                      </span>
                    )}
                    {product.stock_status === "Low Stock" && (
                      <span className="border border-gold text-gold font-body text-[9px] tracking-[0.2em] uppercase px-2.5 py-1">
                        Almost Gone
                      </span>
                    )}
                  </div>

                  <p className="font-body text-[13px] text-ink/60 dark:text-muted-foreground leading-relaxed mb-6 flex-1">
                    {product.description}
                  </p>

                  {/* Colors */}
                  {product.colors?.length > 0 && (
                    <div className="mb-6">
                      <p className="font-body text-[10px] tracking-[0.2em] uppercase text-ink/50 mb-2">
                        Available in:{" "}
                        <span className="text-ink">
                          {product.colors.join(", ")}
                        </span>
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="space-y-3">
                    <button
                      onClick={(e) => {
                        handleAddToCart(e);
                        setTimeout(() => setQuickViewOpen(false), 500);
                      }}
                      disabled={productInCart}
                      className={`w-full bg-ink dark:bg-foreground text-ivory dark:text-background py-4 font-body text-[11px] tracking-[0.25em] uppercase flex items-center justify-center gap-2 transition-colors ${
                        added || productInCart
                          ? "bg-green-600 hover:bg-green-600 cursor-default"
                          : "hover:bg-ink/85 dark:hover:bg-foreground/85"
                      }`}
                    >
                      {added || productInCart ? (
                        <>
                          <Check className="w-4 h-4" /> In Cart
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" /> Add to Cart
                        </>
                      )}
                    </button>
                    <Link
                      to={`/product/${product.id}`}
                      onClick={() => setQuickViewOpen(false)}
                      className="w-full border border-taupe/40 text-ink dark:text-foreground py-3 font-body text-[10px] tracking-[0.25em] uppercase flex items-center justify-center gap-2 hover:border-gold hover:text-gold transition-colors"
                    >
                      View Full Details
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
