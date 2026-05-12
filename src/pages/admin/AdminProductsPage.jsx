import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  X,
  Package,
  Check,
  Filter,
  ChevronDown
} from "lucide-react";
import { useAdminData } from "@/lib/AdminDataContext";

const LINE_COLORS = {
  'darc-again': '#D4AF37',
  'be-holier': '#8B7355',
  'order-again': '#C9A9A6'
};

export default function AdminProductsPage() {
  const { products, lines, addProduct, updateProduct, deleteProduct } = useAdminData();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBrand, setFilterBrand] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    brand: "darc-again",
    style: "Shoulder",
    price_ngn: "",
    price_usd: "",
    stock_status: "In Stock",
    collection: "PROWL BAE",
    is_new: false,
    is_featured: false,
    is_leopard: false,
    colors: "",
    image_url: ""
  });

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand = filterBrand === "all" || product.brand === filterBrand;
      const matchesStatus = filterStatus === "all" || product.stock_status === filterStatus;
      return matchesSearch && matchesBrand && matchesStatus;
    });
  }, [products, searchQuery, filterBrand, filterStatus]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      brand: "darc-again",
      style: "Shoulder",
      price_ngn: "",
      price_usd: "",
      stock_status: "In Stock",
      collection: "PROWL BAE",
      is_new: false,
      is_featured: false,
      is_leopard: false,
      colors: "",
      image_url: ""
    });
    setEditingProduct(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      ...formData,
      price_ngn: parseInt(formData.price_ngn) || 0,
      price_usd: parseFloat(formData.price_usd) || 0,
      colors: formData.colors.split(",").map(c => c.trim()).filter(Boolean),
      image_url: formData.image_url || "/images/placeholder.png"
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      showToast("Product updated successfully");
    } else {
      addProduct(productData);
      showToast("Product added successfully");
    }

    setShowModal(false);
    resetForm();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      ...product,
      price_ngn: product.price_ngn?.toString() || "",
      price_usd: product.price_usd?.toString() || "",
      colors: product.colors?.join(", ") || "",
      image_url: product.image_url || ""
    });
    setShowModal(true);
  };

  const handleDelete = (productId) => {
    deleteProduct(productId);
    setDeleteConfirm(null);
    showToast("Product deleted successfully");
  };

  const getBrandBadge = (brandId) => {
    const brand = lines.find(l => l.id === brandId);
    return {
      label: brand?.name || brandId,
      color: LINE_COLORS[brandId] || '#D4AF37'
    };
  };

  const getStatusBadge = (status) => {
    const styles = {
      'In Stock': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      'Low Stock': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
      'Limited': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
      'Pre-Order': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'Sold Out': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    };
    return styles[status] || styles['In Stock'];
  };

  const styles = ["Shoulder", "Crossbody", "Tote", "Clutch", "Wallet", "Bundle"];
  const stockStatuses = ["In Stock", "Low Stock", "Limited", "Pre-Order", "Sold Out"];
  const collections = ["PROWL BAE", "BE HOLIER", "ORDER AGAIN", "Limited Edition"];

  return (
    <div className="space-y-6">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-20 right-4 z-50 px-4 py-3 rounded shadow-lg ${
              toast.type === 'success' 
                ? 'bg-green-600 text-white' 
                : 'bg-red-600 text-white'
            }`}
          >
            <p className="font-body text-[12px]">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-ink dark:text-foreground">
            Products
          </h1>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-1">
            {products.length} products in your catalog
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-gold text-ink px-5 py-3 font-body text-[11px] tracking-[0.15em] uppercase flex items-center gap-2 hover:bg-gold/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent border border-taupe/30 dark:border-border pl-10 pr-4 py-2.5 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          {/* Brand Filter */}
          <div className="relative">
            <select
              value={filterBrand}
              onChange={(e) => setFilterBrand(e.target.value)}
              className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-2.5 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
            >
              <option value="all">All Brands</option>
              {lines.map(line => (
                <option key={line.id} value={line.id}>{line.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30 pointer-events-none" />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-2.5 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
            >
              <option value="all">All Status</option>
              {stockStatuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-taupe/20 dark:border-border bg-taupe/5 dark:bg-muted">
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Product
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Brand
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Collection
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Price
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Status
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Badges
                </th>
                <th className="text-right px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <Package className="w-12 h-12 text-taupe/30 mx-auto mb-4" />
                    <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70">
                      No products found
                    </p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const brand = getBrandBadge(product.brand);
                  const isEditing = editingProduct?.id === product.id;
                  const isDeleting = deleteConfirm === product.id;
                  
                  return (
                    <tr
                      key={product.id}
                      className={`border-b border-taupe/10 dark:border-border/50 hover:bg-taupe/5 dark:hover:bg-muted/50 transition-colors ${
                        isEditing || isDeleting ? 'bg-gold/5' : ''
                      }`}
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-taupe/10 dark:bg-muted overflow-hidden shrink-0">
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
                      <td className="px-4 py-4">
                        <span 
                          className="text-[10px] px-2 py-1 rounded"
                          style={{ backgroundColor: `${brand.color}20`, color: brand.color }}
                        >
                          {brand.label}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-body text-[11px] text-ink/60 dark:text-muted-foreground/70">
                          {product.collection}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-heading text-[14px] text-gold">
                          ₦{product.price_ngn?.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`font-body text-[9px] tracking-wider uppercase px-2 py-1 rounded ${getStatusBadge(product.stock_status)}`}>
                          {product.stock_status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-1 flex-wrap">
                          {product.is_new && (
                            <span className="bg-ink text-ivory text-[8px] tracking-wider uppercase px-1.5 py-0.5">
                              NEW
                            </span>
                          )}
                          {product.is_featured && (
                            <span className="bg-gold text-ink text-[8px] tracking-wider uppercase px-1.5 py-0.5">
                              FEAT
                            </span>
                          )}
                          {product.is_leopard && (
                            <span className="bg-taupe text-ivory text-[8px] tracking-wider uppercase px-1.5 py-0.5">
                              LEOP
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="p-2 text-ink/40 hover:text-gold transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(product.id)}
                            className="p-2 text-ink/40 hover:text-red-500 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
              onClick={() => {
                setShowModal(false);
                resetForm();
              }}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative bg-ivory dark:bg-card w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-ivory dark:bg-card border-b border-taupe/20 dark:border-border px-6 py-4 flex items-center justify-between z-10">
                <h2 className="font-heading text-xl text-ink dark:text-foreground">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <button
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="p-2 hover:bg-taupe/10 transition-colors"
                >
                  <X className="w-5 h-5 text-ink/60" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <div>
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Brand *
                      </label>
                      <select
                        name="brand"
                        value={formData.brand}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors"
                      >
                        {lines.map(line => (
                          <option key={line.id} value={line.id}>{line.name}</option>
                        ))}
                      </select>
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
                        {collections.map(col => (
                          <option key={col} value={col}>{col}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                        {styles.map(style => (
                          <option key={style} value={style}>{style}</option>
                        ))}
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
                        {stockStatuses.map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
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
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Price (USD)
                      </label>
                      <input
                        type="number"
                        name="price_usd"
                        value={formData.usd_price}
                        onChange={handleInputChange}
                        step="0.01"
                        placeholder="36"
                        className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Image URL
                      </label>
                      <input
                        type="text"
                        name="image_url"
                        value={formData.image_url}
                        onChange={handleInputChange}
                        placeholder="/images/product.png"
                        className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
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

                  <div>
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
                  {[
                    { name: 'is_new', label: 'Mark as New' },
                    { name: 'is_featured', label: 'Featured Product' },
                    { name: 'is_leopard', label: 'Leopard Print' }
                  ].map(checkbox => (
                    <label key={checkbox.name} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name={checkbox.name}
                        checked={formData[checkbox.name]}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div
                        className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                          formData[checkbox.name]
                            ? "bg-gold border-gold"
                            : "border-taupe/40 dark:border-border"
                        }`}
                      >
                        {formData[checkbox.name] && <Check className="w-3 h-3 text-ink" />}
                      </div>
                      <span className="font-body text-[12px] text-ink dark:text-foreground">
                        {checkbox.label}
                      </span>
                    </label>
                  ))}
                </div>

                {/* Form Actions */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
              onClick={() => setDeleteConfirm(null)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative bg-ivory dark:bg-card w-full max-w-sm p-6 text-center"
            >
              <Trash2 className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="font-heading text-xl text-ink dark:text-foreground mb-2">
                Delete Product?
              </h3>
              <p className="font-body text-[13px] text-ink/60 dark:text-muted-foreground/70 mb-6">
                This action cannot be undone. Are you sure you want to delete this product?
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 border border-taupe/40 py-3 font-body text-[11px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground hover:border-ink transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 bg-red-500 text-white py-3 font-body text-[11px] tracking-widest uppercase hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}