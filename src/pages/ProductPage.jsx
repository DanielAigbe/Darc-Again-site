import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Globe,
  Shield,
  Package,
} from "lucide-react";
import Navbar from "../components/darc/Navbar";
import Footer from "../components/darc/Footer";
import ProductCard from "../components/darc/ProductCard";
import productsData from "@/data/products.json";
import { useCart } from "@/lib/CartContext";

export default function ProductPage() {
  const { id } = useParams();
  const [selectedColor, setSelectedColor] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const { addToCart, cartCount } = useCart();
  const [productsDataState, setProductsDataState] = useState([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("darcProducts");
    if (savedProducts) {
      setProductsDataState(JSON.parse(savedProducts));
    } else {
      setProductsDataState(productsData);
    }
  }, []);

  const product = productsDataState.find((p) => p.id === id) || productsDataState[0];
  const images =
    product?.image_gallery?.length > 0
      ? product.image_gallery
      : [product?.image_url].filter(Boolean);
  const relatedMock = productsDataState
    .filter((p) => p.id !== product?.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, 1, product.colors?.[selectedColor] || null);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  if (!product || productsDataState.length === 0) return null;

  return (
    <div className="bg-ivory min-h-screen">
      <Navbar cartCount={cartCount} />
      <div className="pt-20">
        {/* Breadcrumb */}
        <div className="px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <Link
            to="/shop"
            className="font-body text-xs tracking-widest uppercase text-white/30 hover:text-gold transition-colors flex items-center gap-2"
          >
            <ChevronLeft className="w-3 h-3" /> Back to Shop
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-square overflow-hidden bg-charcoal group">
              <img
                src={images[imgIdx] || product.image_url}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setImgIdx((i) => (i - 1 + images.length) % images.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-ink/50 text-ivory p-2 hover:bg-gold hover:text-ink transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-ink/50 text-ivory p-2 hover:bg-gold hover:text-ink transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 mt-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    className={`w-16 h-16 overflow-hidden border-2 transition-colors ${i === imgIdx ? "border-gold" : "border-transparent"}`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col"
          >
            <div className="mb-2 flex gap-2">
              {product.is_new && (
                <span className="bg-ink text-ivory font-body text-[9px] tracking-widest uppercase px-2.5 py-1 font-medium">
                  New
                </span>
              )}
              {product.is_leopard && (
                <span className="bg-gold text-ink font-body text-[9px] tracking-widest uppercase px-2.5 py-1 font-semibold">
                  Rare 💎
                </span>
              )}
              {product.stock_status === "Low Stock" && (
                <span className="border border-gold text-gold-dark font-body text-[9px] tracking-widest uppercase px-2.5 py-1">
                  Almost Gone
                </span>
              )}
            </div>

            <p className="font-body text-[10px] tracking-[0.4em] uppercase text-gold/70 mb-2">
              {product.collection} · {product.style}
            </p>
            <h1 className="font-heading text-3xl md:text-4xl text-ink leading-tight mb-4">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-heading text-3xl text-gold font-semibold">
                ₦{product.price_ngn?.toLocaleString()}
              </span>
              {product.price_usd && (
                <span className="font-body text-sm text-ink/40">
                  (~${product.price_usd} USD)
                </span>
              )}
            </div>

            <div className="w-full h-px bg-taupe/30 mb-6" />

            <p className="font-body text-[13px] text-ink/60 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mb-8">
                <p className="font-body text-[10px] tracking-[0.3em] uppercase text-ink/50 mb-3">
                  Color:{" "}
                  <span className="text-ink">
                    {product.colors[selectedColor]}
                  </span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`font-body text-[10px] tracking-wider uppercase border px-4 py-2 transition-colors ${selectedColor === i ? "border-ink bg-ink text-ivory" : "border-taupe/40 text-ink/50 hover:border-ink/40"}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock_status === "Sold Out"}
              className={`flex items-center justify-center gap-3 w-full py-4 font-body text-[11px] tracking-[0.3em] uppercase font-semibold transition-all duration-300 mb-4 ${
                added
                  ? "bg-green-700 text-white"
                  : product.stock_status === "Sold Out"
                    ? "bg-ink/10 text-ink/30 cursor-not-allowed"
                    : "bg-ink text-ivory hover:bg-ink/85"
              }`}
              style={
                !added && product.stock_status !== "Sold Out"
                  ? { boxShadow: "0 0 30px rgba(201,168,76,0.25)" }
                  : {}
              }
            >
              <ShoppingBag className="w-4 h-4" />
              {added
                ? "Added to Cart ✓"
                : product.stock_status === "Pre-Order"
                  ? "Pre-Order Now"
                  : "Add to Cart"}
            </button>

            <a
              href="https://tiktok.com/@darcagain"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 border border-taupe/40 text-ink/60 font-body text-[10px] tracking-[0.25em] uppercase hover:border-gold hover:text-gold transition-colors mb-8"
            >
              <MessageCircle className="w-4 h-4" /> DM for International Orders
            </a>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-taupe/25">
              {[
                { icon: Globe, label: "Ships Worldwide" },
                { icon: Package, label: "Luxury Packaging" },
                { icon: Shield, label: "Secure Payment" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <Icon className="w-4 h-4 text-gold/70" />
                  <span className="font-body text-[9px] tracking-wider uppercase text-ink/40">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24 mt-16 border-t border-taupe/25 pt-16">
          <h3 className="font-heading text-2xl text-ink mb-10">
            You May Also Love
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedMock.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
