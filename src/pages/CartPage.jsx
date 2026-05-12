import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ChevronRight,
  Heart,
  Tag,
  Lock,
  Globe,
  Package,
  Shield,
  ArrowRight,
} from "lucide-react";
import Navbar from "../components/darc/Navbar";
import Footer from "../components/darc/Footer";
import ProductCard from "../components/darc/ProductCard";
import { useCart } from "../lib/CartContext";
import productsData from "@/data/products.json";

/**
 * CartPage - Shopping cart page for DARĆ AGAIN
 *
 * Features:
 * - Cart items display with brand badges, quantity controls, remove buttons
 * - Sticky order summary sidebar with subtotal, shipping, promo codes
 * - Cross-sell section with related products
 * - Empty cart state with beautiful messaging
 * - Dark mode support via .dark class on html
 *
 * Integrates with:
 * - CartContext for cart state management
 * - Navbar for cart count badge
 * - CheckoutPage for proceeding to checkout
 */

export default function CartPage() {
  const navigate = useNavigate();
  const {
    cartItems,
    cartCount,
    subtotal,
    removeFromCart,
    updateQuantity,
    addToWishlist,
  } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [shippingOption, setShippingOption] = useState("nigeria");
  const [mounted, setMounted] = useState(false);
  const [productsDataState, setProductsDataState] = useState([]);

  // Shipping rates
  const shippingRates = {
    nigeria: 2500,
    westAfrica: 7500,
    international: 15000,
  };

  const shippingCost = shippingRates[shippingOption] || 0;
  const discount = appliedPromo ? Math.round(subtotal * 0.1) : 0; // 10% off for demo
  const total = subtotal + shippingCost - discount;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const savedProducts = localStorage.getItem("darcProducts");
    if (savedProducts) {
      setProductsDataState(JSON.parse(savedProducts));
    } else {
      setProductsDataState(productsData);
    }
  }, []);

  // Cross-sell products (random 4)
  const crossSellProducts = productsDataState
    .filter((p) => !cartItems.find((cart) => cart.id === p.id))
    .slice(0, 4);

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === "DARC10") {
      setAppliedPromo("DARC10");
      setPromoCode("");
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
  };

  const handleProceedToCheckout = () => {
    navigate("/checkout");
  };

  // Get brand display name
  const getBrandLabel = (brand) => {
    switch (brand) {
      case "darc-again":
        return "PROWL BAE";
      case "be-holier":
        return "BE HOLIER";
      case "order-again":
        return "ORDER AGAIN Bundle";
      default:
        return brand.toUpperCase();
    }
  };

  const getBrandBadgeStyle = (brand) => {
    switch (brand) {
      case "darc-again":
        return "bg-ink text-ivory";
      case "be-holier":
        return "bg-gold text-ink";
      case "order-again":
        return "bg-taupe text-ink";
      default:
        return "bg-ink text-ivory";
    }
  };

  // Empty cart state
  if (!cartItems.length && mounted) {
    return (
      <div className="bg-ivory dark:bg-background min-h-screen">
        <Navbar cartCount={0} />

        <div className="pt-32 pb-24 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto text-center"
          >
            {/* Empty cart illustration */}
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-taupe/10 flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-taupe/40" />
            </div>

            <h1 className="font-heading text-3xl md:text-4xl text-ink dark:text-foreground mb-4">
              Your cart feels a little empty...
            </h1>
            <p className="font-body text-ink/50 dark:text-muted-foreground mb-10 leading-relaxed">
              Explore <span className="text-gold">PROWL BAE</span>,
              <span className="text-gold"> BE HOLIER</span> or
              <span className="text-gold"> ORDER AGAIN</span> to find your
              perfect piece.
            </p>

            <div className="space-y-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 bg-ink dark:bg-foreground text-ivory dark:text-background px-8 py-4 font-body text-[11px] tracking-[0.3em] uppercase hover:bg-ink/85 transition-colors"
              >
                Explore Collections <ArrowRight className="w-4 h-4" />
              </Link>
              <div>
                <p className="font-body text-[11px] text-ink/30 dark:text-muted-foreground/50 mb-3">
                  Or shop by brand:
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {[
                    { label: "PROWL BAE", to: "/collections/prowl-bae" },
                    { label: "BE HOLIER", to: "/be-holier" },
                    { label: "ORDER AGAIN", to: "/order-again" },
                  ].map((brand) => (
                    <Link
                      key={brand.to}
                      to={brand.to}
                      className="font-body text-[10px] tracking-widest uppercase border border-taupe/30 text-ink/60 dark:text-muted-foreground dark:border-muted px-3 py-2 hover:border-gold hover:text-gold transition-colors"
                    >
                      {brand.label}
                    </Link>
                  ))}
                </div>
              </div>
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
                icon: Shield,
                label: "Secure Checkout",
                desc: "Paystack Protected",
              },
              {
                icon: Package,
                label: "Luxury Packaging",
                desc: "Every order = gift",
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
      <Navbar cartCount={cartCount} />

      <main className="pt-24 pb-20">
        {/* Hero Title Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-7xl mx-auto px-4 md:px-8 mb-12"
        >
          <h1 className="font-heading text-4xl md:text-5xl text-ink dark:text-foreground text-center mb-3">
            Your DARĆ Cart
          </h1>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 text-center tracking-wide">
            Timeless pieces, ready to ship worldwide 🌍
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 mt-4 font-body text-[10px] tracking-widest uppercase text-ink/30 dark:text-muted-foreground/50">
            <Link to="/shop" className="hover:text-gold transition-colors">
              Shop
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-ink dark:text-foreground">Cart</span>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Cart Items Section */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="popLayout">
                {cartItems.map((item, index) => (
                  <motion.div
                    key={`${item.id}-${item.selectedColor}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-taupe/20 dark:border-border py-6 first:pt-0"
                  >
                    <div className="flex gap-4 md:gap-6">
                      {/* Product Image */}
                      <Link to={`/product/${item.id}`} className="shrink-0">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-charcoal/10 dark:bg-muted overflow-hidden">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </Link>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        {/* Brand Badge */}
                        <span
                          className={`inline-block font-body text-[8px] tracking-[0.2em] uppercase px-2 py-1 mb-2 ${getBrandBadgeStyle(item.brand)}`}
                        >
                          {getBrandLabel(item.brand)}
                        </span>

                        <Link to={`/product/${item.id}`}>
                          <h3 className="font-heading text-lg text-ink dark:text-foreground mb-1 hover:text-gold transition-colors line-clamp-1">
                            {item.name}
                          </h3>
                        </Link>

                        {/* Color/Variant */}
                        {item.selectedColor && (
                          <p className="font-body text-[11px] text-ink/50 dark:text-muted-foreground/70 mb-3">
                            {item.selectedColor}
                          </p>
                        )}

                        {/* Price */}
                        <p className="font-heading text-xl text-gold mb-4">
                          ₦{item.price_ngn?.toLocaleString()}
                        </p>

                        {/* Quantity & Actions */}
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          {/* Quantity Selector */}
                          <div className="flex items-center border border-taupe/30 dark:border-border">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.selectedColor,
                                  item.quantity - 1,
                                )
                              }
                              className="p-2 hover:bg-taupe/10 dark:hover:bg-muted transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3 text-ink/60 dark:text-muted-foreground" />
                            </button>
                            <span className="w-10 text-center font-body text-[13px] text-ink dark:text-foreground">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.selectedColor,
                                  item.quantity + 1,
                                )
                              }
                              className="p-2 hover:bg-taupe/10 dark:hover:bg-muted transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3 text-ink/60 dark:text-muted-foreground" />
                            </button>
                          </div>

                          {/* Subtotal for item */}
                          <p className="font-body text-[11px] text-ink/50 dark:text-muted-foreground/70">
                            Subtotal:{" "}
                            <span className="text-ink dark:text-foreground font-medium">
                              ₦
                              {(
                                item.price_ngn * item.quantity
                              ).toLocaleString()}
                            </span>
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-4 mt-4">
                          <button
                            onClick={() =>
                              removeFromCart(item.id, item.selectedColor)
                            }
                            className="flex items-center gap-1.5 font-body text-[10px] tracking-widest uppercase text-ink/40 hover:text-red-500 dark:text-muted-foreground/50 dark:hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                          <button 
                            onClick={() => {
                              addToWishlist(item);
                              removeFromCart(item.id, item.selectedColor);
                            }}
                            className="flex items-center gap-1.5 font-body text-[10px] tracking-widest uppercase text-ink/40 hover:text-red-500 dark:text-muted-foreground/50 dark:hover:text-red-400 transition-colors"
                          >
                            <Heart className="w-3.5 h-3.5" />
                            Save for Later
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Continue Shopping */}
              <div className="pt-6">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 font-body text-[11px] tracking-widest uppercase text-ink/50 hover:text-gold dark:text-muted-foreground/70 dark:hover:text-gold transition-colors"
                >
                  <ChevronRight className="w-3 h-3 rotate-180" />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 md:p-8"
                >
                  <h2 className="font-heading text-xl text-ink dark:text-foreground mb-6 pb-4 border-b border-taupe/20 dark:border-border">
                    Order Summary
                  </h2>

                  {/* Shipping Calculator */}
                  <div className="mb-6">
                    <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-ink/60 dark:text-muted-foreground mb-3">
                      Delivery Location
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: "nigeria", label: "Nigeria", price: "₦2,500" },
                        {
                          id: "westAfrica",
                          label: "West Africa",
                          price: "₦7,500",
                        },
                        {
                          id: "international",
                          label: "International",
                          price: "₦15,000",
                        },
                      ].map((option) => (
                        <label
                          key={option.id}
                          className={`flex items-center justify-between p-3 border cursor-pointer transition-colors ${
                            shippingOption === option.id
                              ? "border-gold bg-gold/5 dark:bg-gold/10"
                              : "border-taupe/20 dark:border-border hover:border-taupe/40"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping"
                              value={option.id}
                              checked={shippingOption === option.id}
                              onChange={(e) =>
                                setShippingOption(e.target.value)
                              }
                              className="sr-only"
                            />
                            <div
                              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                shippingOption === option.id
                                  ? "border-gold"
                                  : "border-taupe/40"
                              }`}
                            >
                              {shippingOption === option.id && (
                                <div className="w-2 h-2 rounded-full bg-gold" />
                              )}
                            </div>
                            <span className="font-body text-[12px] text-ink dark:text-foreground">
                              {option.label}
                            </span>
                          </div>
                          <span className="font-body text-[12px] text-ink/60 dark:text-muted-foreground">
                            {option.price}
                          </span>
                        </label>
                      ))}
                    </div>
                    <p className="font-body text-[9px] text-ink/40 dark:text-muted-foreground/50 mt-2">
                      🌍 Estimated delivery: 3-7 days (Nigeria) / 7-14 days
                      (International)
                    </p>
                  </div>

                  {/* Promo Code */}
                  <div className="mb-6">
                    <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-ink/60 dark:text-muted-foreground mb-3">
                      Promo Code
                    </label>
                    {appliedPromo ? (
                      <div className="flex items-center justify-between p-3 bg-gold/10 border border-gold/30">
                        <div className="flex items-center gap-2">
                          <Tag className="w-3.5 h-3.5 text-gold" />
                          <span className="font-body text-[12px] text-gold font-medium">
                            {appliedPromo}
                          </span>
                          <span className="font-body text-[10px] text-gold/70">
                            (-10%)
                          </span>
                        </div>
                        <button
                          onClick={handleRemovePromo}
                          className="text-ink/40 hover:text-red-500 text-xs"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) =>
                            setPromoCode(e.target.value.toUpperCase())
                          }
                          placeholder="Enter code"
                          className="flex-1 bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[12px] text-ink dark:text-foreground placeholder-ink/30 dark:placeholder-muted-foreground/50 focus:outline-none focus:border-gold transition-colors"
                        />
                        <button
                          onClick={handleApplyPromo}
                          className="bg-ink dark:bg-foreground text-ivory dark:text-background px-4 py-3 font-body text-[10px] tracking-widest uppercase hover:bg-ink/80 dark:hover:bg-foreground/80 transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between font-body text-[13px]">
                      <span className="text-ink/60 dark:text-muted-foreground">
                        Subtotal
                      </span>
                      <span className="text-ink dark:text-foreground">
                        ₦{subtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between font-body text-[13px]">
                      <span className="text-ink/60 dark:text-muted-foreground">
                        Shipping
                      </span>
                      <span className="text-ink dark:text-foreground">
                        ₦{shippingCost.toLocaleString()}
                      </span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between font-body text-[13px] text-green-600">
                        <span>Discount</span>
                        <span>-₦{discount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="pt-4 border-t border-taupe/20 dark:border-border flex justify-between">
                      <span className="font-heading text-lg text-ink dark:text-foreground">
                        Total
                      </span>
                      <span className="font-heading text-2xl text-gold">
                        ₦{total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full bg-ink dark:bg-foreground text-ivory dark:text-background py-4 font-body text-[11px] tracking-[0.3em] uppercase hover:bg-ink/85 dark:hover:bg-foreground/85 transition-colors flex items-center justify-center gap-2 group"
                    style={{ boxShadow: "0 0 30px rgba(201,168,76,0.2)" }}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Proceed to Checkout
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {/* Secure Checkout Badge */}
                  <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-taupe/10 dark:border-border/50">
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-3 h-3 text-gold/60" />
                      <span className="font-body text-[9px] tracking-wider text-ink/30 dark:text-muted-foreground/50">
                        SSL Secure
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Lock className="w-3 h-3 text-gold/60" />
                      <span className="font-body text-[9px] tracking-wider text-ink/30 dark:text-muted-foreground/50">
                        Paystack Protected
                      </span>
                    </div>
                  </div>

                  {/* DM Note */}
                  <p className="font-body text-[10px] text-center text-ink/30 dark:text-muted-foreground/50 mt-4 leading-relaxed">
                    Prefer to order via DM? Message us on WhatsApp/Snapchat
                    @ms.wonu
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Cross-sell Section */}
          {crossSellProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-20 pt-12 border-t border-taupe/20 dark:border-border"
            >
              <div className="text-center mb-10">
                <h2 className="font-heading text-2xl md:text-3xl text-ink dark:text-foreground mb-3">
                  Complete the Look
                </h2>
                <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70">
                  Pair with ORDER AGAIN treats or explore more PROWL BAE pieces
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {crossSellProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
