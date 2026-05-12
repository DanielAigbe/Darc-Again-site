import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Package,
  ShoppingBag,
  Heart,
  Users,
  DollarSign,
  Plus,
  Edit2,
  Trash2,
  Eye,
  ChevronRight,
  BarChart3,
  Settings,
  LogOut,
  X,
  Check,
  AlertCircle,
} from "lucide-react";
import Navbar from "../components/darc/Navbar";
import Footer from "../components/darc/Footer";
import productsData from "@/data/products.json";

/**
 * DashboardPage - Admin dashboard for DARĆ AGAIN owner (Ms. Wonu)
 *
 * Features:
 * - Simple PIN-based authentication (demo)
 * - Overview statistics
 * - Product management (add, edit, delete)
 * - Quick actions
 * - Dark mode support
 *
 * Route: /dashboard
 */

const ADMIN_PIN = "2024"; // Simple PIN for demo

export default function DashboardPage() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);
  const [products, setProducts] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    collection: "PROWL BAE",
    brand: "darc-again",
    style: "Shoulder",
    price_ngn: "",
    price_usd: "",
    is_leopard: false,
    is_new: false,
    is_featured: false,
    stock_status: "In Stock",
    description: "",
    colors: "",
  });

  useEffect(() => {
    // Load products from localStorage or use default
    const savedProducts = localStorage.getItem("darcProducts");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(productsData);
      localStorage.setItem("darcProducts", JSON.stringify(productsData));
    }
  }, []);

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setIsAuthenticated(true);
      localStorage.setItem("darcAdminAuth", "true");
      setPinError(false);
    } else {
      setPinError(true);
      setPin("");
    }
  };

  // Check if already authenticated
  useEffect(() => {
    const auth = localStorage.getItem("darcAdminAuth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("darcAdminAuth");
    navigate("/");
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      collection: "PROWL BAE",
      brand: "darc-again",
      style: "Shoulder",
      price_ngn: "",
      price_usd: "",
      is_leopard: false,
      is_new: false,
      is_featured: false,
      stock_status: "In Stock",
      description: "",
      colors: "",
    });
    setEditingProduct(null);
  };

  const handleSubmitProduct = (e) => {
    e.preventDefault();

    const productData = {
      ...formData,
      price_ngn: parseInt(formData.price_ngn) || 0,
      price_usd: parseFloat(formData.price_usd) || 0,
      colors: formData.colors
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      image_url: editingProduct?.image_url || "/images/placeholder.png",
      id: editingProduct?.id || `p${Date.now()}`,
    };

    let updatedProducts;
    if (editingProduct) {
      updatedProducts = products.map((p) =>
        p.id === editingProduct.id ? productData : p,
      );
    } else {
      updatedProducts = [...products, productData];
    }

    setProducts(updatedProducts);
    localStorage.setItem("darcProducts", JSON.stringify(updatedProducts));
    setShowAddModal(false);
    resetForm();
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      ...product,
      price_ngn: product.price_ngn?.toString() || "",
      price_usd: product.price_usd?.toString() || "",
      colors: product.colors?.join(", ") || "",
    });
    setShowAddModal(true);
  };

  const handleDeleteProduct = (productId) => {
    if (confirm("Are you sure you want to delete this product?")) {
      const updatedProducts = products.filter((p) => p.id !== productId);
      setProducts(updatedProducts);
      localStorage.setItem("darcProducts", JSON.stringify(updatedProducts));
    }
  };

  // Calculate stats
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + (p.price_ngn || 0), 0);
  const featuredProducts = products.filter((p) => p.is_featured).length;
  const lowStockProducts = products.filter(
    (p) => p.stock_status === "Low Stock" || p.stock_status === "Limited",
  ).length;

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="bg-ivory dark:bg-background min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-8 md:p-12 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
            <Settings className="w-8 h-8 text-gold" />
          </div>
          <h1 className="font-heading text-2xl md:text-3xl text-ink dark:text-foreground mb-2">
            DARĆ AGAIN Admin
          </h1>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mb-8">
            Enter your PIN to access the dashboard
          </p>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <input
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setPinError(false);
                }}
                placeholder="Enter PIN"
                maxLength={6}
                className={`w-full bg-transparent border px-6 py-4 font-body text-2xl text-center tracking-[0.5em] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none transition-colors ${
                  pinError
                    ? "border-red-500"
                    : "border-taupe/30 dark:border-border focus:border-gold"
                }`}
              />
              {pinError && (
                <p className="text-red-500 text-[11px] mt-2 font-body">
                  Incorrect PIN. Please try again.
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-ink dark:bg-foreground text-ivory dark:text-background py-4 font-body text-[11px] tracking-[0.25em] uppercase hover:bg-ink/85 transition-colors"
            >
              Access Dashboard
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-taupe/10 dark:border-border">
            <Link
              to="/"
              className="font-body text-[11px] text-ink/40 hover:text-gold transition-colors"
            >
              ← Back to site
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Dashboard content
  return (
    <div className="bg-ivory dark:bg-background min-h-screen">
      {/* Header */}
      <header className="bg-ink text-ivory sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-heading text-lg tracking-[0.15em]">
              DARĆ AGAIN
            </span>
            <span className="bg-gold text-ink text-[9px] tracking-widest uppercase px-2 py-0.5 font-body">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="font-body text-[11px] text-ivory/60 hover:text-ivory transition-colors"
            >
              View Site
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 font-body text-[11px] text-ivory/60 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Page Title */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl text-ink dark:text-foreground">
              Dashboard
            </h1>
            <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70">
              Welcome back, Ms. Wonu ✨
            </p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowAddModal(true);
            }}
            className="bg-gold text-ink px-6 py-3 font-body text-[11px] tracking-[0.2em] uppercase flex items-center gap-2 hover:bg-gold/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            {
              icon: Package,
              label: "Total Products",
              value: totalProducts,
              color: "text-gold",
            },
            {
              icon: DollarSign,
              label: "Inventory Value",
              value: `₦${totalValue.toLocaleString()}`,
              color: "text-green-600",
            },
            {
              icon: Eye,
              label: "Featured",
              value: featuredProducts,
              color: "text-blue-600",
            },
            {
              icon: AlertCircle,
              label: "Low Stock",
              value: lowStockProducts,
              color: "text-orange-500",
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6"
            >
              <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
              <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-1">
                {stat.label}
              </p>
              <p className="font-heading text-2xl text-ink dark:text-foreground">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-taupe/20 dark:border-border">
          {[
            { id: "overview", label: "Overview", icon: BarChart3 },
            { id: "products", label: "Products", icon: Package },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 font-body text-[11px] tracking-widest uppercase transition-colors border-b-2 ${
                activeTab === tab.id
                  ? "border-gold text-gold"
                  : "border-transparent text-ink/50 hover:text-ink dark:text-muted-foreground/70 dark:hover:text-muted-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Table */}
        {activeTab === "products" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white dark:bg-card border border-taupe/20 dark:border-border overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-taupe/20 dark:border-border bg-taupe/5 dark:bg-muted">
                    <th className="text-left px-6 py-4 font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                      Product
                    </th>
                    <th className="text-left px-6 py-4 font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                      Collection
                    </th>
                    <th className="text-left px-6 py-4 font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                      Price
                    </th>
                    <th className="text-left px-6 py-4 font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                      Stock
                    </th>
                    <th className="text-left px-6 py-4 font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                      Status
                    </th>
                    <th className="text-right px-6 py-4 font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product, i) => (
                    <tr
                      key={product.id}
                      className="border-b border-taupe/10 dark:border-border/50 hover:bg-taupe/5 dark:hover:bg-muted/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-muted overflow-hidden shrink-0">
                            {product.image_url ? (
                              <img
                                src={product.image_url}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="w-5 h-5 text-taupe/40" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-body text-[13px] text-ink dark:text-foreground font-medium">
                              {product.name}
                            </p>
                            <p className="font-body text-[10px] text-ink/40 dark:text-muted-foreground/50">
                              {product.style}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-body text-[11px] text-ink/60 dark:text-muted-foreground/70">
                          {product.collection}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-heading text-[14px] text-gold">
                          ₦{product.price_ngn?.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`font-body text-[10px] tracking-wider uppercase px-2 py-1 ${
                            product.stock_status === "In Stock"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : product.stock_status === "Low Stock" ||
                                  product.stock_status === "Limited"
                                ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                                : "bg-gray-100 text-gray-600 dark:bg-gray-900/30 dark:text-gray-400"
                          }`}
                        >
                          {product.stock_status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1">
                          {product.is_new && (
                            <span className="bg-ink text-ivory text-[8px] tracking-wider uppercase px-2 py-0.5">
                              New
                            </span>
                          )}
                          {product.is_featured && (
                            <span className="bg-gold text-ink text-[8px] tracking-wider uppercase px-2 py-0.5">
                              Featured
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="p-2 text-ink/40 hover:text-gold transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-ink/40 hover:text-red-500 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <Link
                            to={`/product/${product.id}`}
                            className="p-2 text-ink/40 hover:text-gold transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Overview Content */}
        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Recent Activity */}
            <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
              <h3 className="font-heading text-xl text-ink dark:text-foreground mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    resetForm();
                    setShowAddModal(true);
                  }}
                  className="w-full flex items-center gap-3 p-4 border border-taupe/20 dark:border-border hover:border-gold hover:bg-gold/5 transition-colors text-left"
                >
                  <Plus className="w-5 h-5 text-gold" />
                  <div>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">
                      Add New Product
                    </p>
                    <p className="font-body text-[10px] text-ink/40 dark:text-muted-foreground/50">
                      Create a new product listing
                    </p>
                  </div>
                </button>
                <Link
                  to="/shop"
                  className="w-full flex items-center gap-3 p-4 border border-taupe/20 dark:border-border hover:border-gold hover:bg-gold/5 transition-colors"
                >
                  <ShoppingBag className="w-5 h-5 text-gold" />
                  <div>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">
                      View Shop
                    </p>
                    <p className="font-body text-[10px] text-ink/40 dark:text-muted-foreground/50">
                      Preview your storefront
                    </p>
                  </div>
                </Link>
                <Link
                  to="/cart"
                  className="w-full flex items-center gap-3 p-4 border border-taupe/20 dark:border-border hover:border-gold hover:bg-gold/5 transition-colors"
                >
                  <ShoppingBag className="w-5 h-5 text-gold" />
                  <div>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">
                      View Cart
                    </p>
                    <p className="font-body text-[10px] text-ink/40 dark:text-muted-foreground/50">
                      Preview the cart page
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Product Collections */}
            <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
              <h3 className="font-heading text-xl text-ink dark:text-foreground mb-4">
                Products by Collection
              </h3>
              <div className="space-y-3">
                {["PROWL BAE", "BE HOLIER", "ORDER AGAIN"].map((collection) => {
                  const count = products.filter(
                    (p) => p.collection === collection,
                  ).length;
                  return (
                    <div
                      key={collection}
                      className="flex items-center justify-between p-3 bg-taupe/5 dark:bg-muted"
                    >
                      <span className="font-body text-[13px] text-ink dark:text-foreground">
                        {collection}
                      </span>
                      <span className="font-heading text-lg text-gold">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Add/Edit Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={() => {
              setShowAddModal(false);
              resetForm();
            }}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-ivory dark:bg-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-ivory dark:bg-card border-b border-taupe/20 dark:border-border px-6 py-4 flex items-center justify-between">
              <h2 className="font-heading text-xl text-ink dark:text-foreground">
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
                className="p-2 hover:bg-taupe/10 transition-colors"
              >
                <X className="w-5 h-5 text-ink/60" />
              </button>
            </div>

            <form onSubmit={handleSubmitProduct} className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. PROWL BAE Leopard Edition"
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Collection
                  </label>
                  <select
                    name="collection"
                    value={formData.collection}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="PROWL BAE">PROWL BAE</option>
                    <option value="BE HOLIER">BE HOLIER</option>
                    <option value="ORDER AGAIN">ORDER AGAIN</option>
                    <option value="Limited Edition">Limited Edition</option>
                  </select>
                </div>

                <div>
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Brand
                  </label>
                  <select
                    name="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="darc-again">DARĆ AGAIN</option>
                    <option value="be-holier">BE HOLIER</option>
                    <option value="order-again">ORDER AGAIN</option>
                  </select>
                </div>

                <div>
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Style
                  </label>
                  <select
                    name="style"
                    value={formData.style}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="Shoulder">Shoulder Bag</option>
                    <option value="Crossbody">Crossbody</option>
                    <option value="Tote">Tote</option>
                    <option value="Clutch">Clutch</option>
                    <option value="Wallet">Wallet</option>
                    <option value="Bundle">Bundle</option>
                  </select>
                </div>

                <div>
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Stock Status
                  </label>
                  <select
                    name="stock_status"
                    value={formData.stock_status}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Limited">Limited</option>
                    <option value="Pre-Order">Pre-Order</option>
                    <option value="Sold Out">Sold Out</option>
                  </select>
                </div>

                <div>
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Price (₦) *
                  </label>
                  <input
                    type="number"
                    name="price_ngn"
                    value={formData.price_ngn}
                    onChange={handleInputChange}
                    required
                    placeholder="52999"
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Price (USD)
                  </label>
                  <input
                    type="number"
                    name="price_usd"
                    value={formData.price_usd}
                    onChange={handleInputChange}
                    step="0.01"
                    placeholder="36"
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Colors (comma-separated)
                  </label>
                  <input
                    type="text"
                    name="colors"
                    value={formData.colors}
                    onChange={handleInputChange}
                    placeholder="Leopard/Gold, Obsidian Black"
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Describe this product..."
                    className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Checkboxes */}
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_new"
                    checked={formData.is_new}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                      formData.is_new
                        ? "bg-gold border-gold"
                        : "border-taupe/40 dark:border-border"
                    }`}
                  >
                    {formData.is_new && <Check className="w-3 h-3 text-ink" />}
                  </div>
                  <span className="font-body text-[12px] text-ink dark:text-foreground">
                    Mark as New
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_featured"
                    checked={formData.is_featured}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                      formData.is_featured
                        ? "bg-gold border-gold"
                        : "border-taupe/40 dark:border-border"
                    }`}
                  >
                    {formData.is_featured && (
                      <Check className="w-3 h-3 text-ink" />
                    )}
                  </div>
                  <span className="font-body text-[12px] text-ink dark:text-foreground">
                    Featured Product
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_leopard"
                    checked={formData.is_leopard}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                      formData.is_leopard
                        ? "bg-gold border-gold"
                        : "border-taupe/40 dark:border-border"
                    }`}
                  >
                    {formData.is_leopard && (
                      <Check className="w-3 h-3 text-ink" />
                    )}
                  </div>
                  <span className="font-body text-[12px] text-ink dark:text-foreground">
                    Leopard Print
                  </span>
                </label>
              </div>

              {/* Submit */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    resetForm();
                  }}
                  className="flex-1 border border-taupe/40 py-4 font-body text-[11px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground hover:border-ink transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-ink dark:bg-foreground text-ivory dark:text-background py-4 font-body text-[11px] tracking-widest uppercase hover:bg-ink/85 transition-colors"
                >
                  {editingProduct ? "Update Product" : "Add Product"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
}
