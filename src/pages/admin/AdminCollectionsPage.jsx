import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Layers,
  Edit2,
  Trash2,
  X,
  Eye,
  EyeOff,
  Check,
  Image
} from "lucide-react";
import { useAdminData } from "@/lib/AdminDataContext";

export default function AdminCollectionsPage() {
  const { collections, products, addCollection, updateCollection, deleteCollection } = useAdminData();
  
  const [showModal, setShowModal] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    coverImage: "",
    productIds: [],
    visibility: "public"
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      coverImage: "",
      productIds: [],
      visibility: "public"
    });
    setEditingCollection(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProductToggle = (productId) => {
    setFormData(prev => ({
      ...prev,
      productIds: prev.productIds.includes(productId)
        ? prev.productIds.filter(id => id !== productId)
        : [...prev.productIds, productId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingCollection) {
      updateCollection(editingCollection.id, formData);
      showToast("Collection updated successfully");
    } else {
      addCollection(formData);
      showToast("Collection created successfully");
    }

    setShowModal(false);
    resetForm();
  };

  const handleEdit = (collection) => {
    setEditingCollection(collection);
    setFormData({
      ...collection,
      productIds: collection.productIds || []
    });
    setShowModal(true);
  };

  const handleDelete = (collectionId) => {
    deleteCollection(collectionId);
    setDeleteConfirm(null);
    showToast("Collection deleted successfully");
  };

  const getCollectionProducts = (collection) => {
    return products.filter(p => collection.productIds?.includes(p.id));
  };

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
              toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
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
            Collections
          </h1>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-1">
            {collections.length} collections for your shop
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
          New Collection
        </button>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((collection) => {
          const collectionProducts = getCollectionProducts(collection);
          return (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-card border border-taupe/20 dark:border-border overflow-hidden group"
            >
              {/* Cover Image */}
              <div className="aspect-video bg-taupe/10 dark:bg-muted relative overflow-hidden">
                {collection.coverImage ? (
                  <img
                    src={collection.coverImage}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Layers className="w-12 h-12 text-taupe/30" />
                  </div>
                )}
                <div className={`absolute top-3 right-3 px-2 py-1 rounded text-[9px] tracking-wider uppercase font-body ${
                  collection.visibility === 'public' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-taupe text-ink/60'
                }`}>
                  {collection.visibility === 'public' ? 'Public' : 'Hidden'}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-heading text-lg text-ink dark:text-foreground">
                    {collection.name}
                  </h3>
                </div>
                <p className="font-body text-[12px] text-ink/50 dark:text-muted-foreground/70 mb-4 line-clamp-2">
                  {collection.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-body text-[10px] text-ink/40 dark:text-muted-foreground/50">
                    {collectionProducts.length} products
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(collection)}
                      className="p-2 text-ink/40 hover:text-gold transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(collection.id)}
                      className="p-2 text-ink/40 hover:text-red-500 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Product Previews */}
                {collectionProducts.length > 0 && (
                  <div className="flex gap-2 mt-4 pt-4 border-t border-taupe/10 dark:border-border">
                    {collectionProducts.slice(0, 3).map(product => (
                      <div key={product.id} className="w-10 h-10 bg-taupe/10 rounded overflow-hidden">
                        {product.image_url ? (
                          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Layers className="w-4 h-4 text-taupe/30" />
                          </div>
                        )}
                      </div>
                    ))}
                    {collectionProducts.length > 3 && (
                      <div className="w-10 h-10 bg-taupe/10 rounded flex items-center justify-center">
                        <span className="font-body text-[9px] text-ink/50">
                          +{collectionProducts.length - 3}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Add New Card */}
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="border-2 border-dashed border-taupe/30 dark:border-border hover:border-gold transition-colors p-8 flex flex-col items-center justify-center text-center min-h-[300px]"
        >
          <Plus className="w-8 h-8 text-taupe/40 mb-3" />
          <span className="font-body text-[13px] text-ink/40 dark:text-muted-foreground/50">
            Create New Collection
          </span>
        </button>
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
              className="relative bg-ivory dark:bg-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-ivory dark:bg-card border-b border-taupe/20 dark:border-border px-6 py-4 flex items-center justify-between z-10">
                <h2 className="font-heading text-xl text-ink dark:text-foreground">
                  {editingCollection ? "Edit Collection" : "Create Collection"}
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
                <div className="space-y-4">
                  <div>
                    <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                      Collection Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. PROWL BAE, Leopard Prints"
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
                      placeholder="Describe this collection..."
                      className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                      Cover Image URL
                    </label>
                    <input
                      type="text"
                      name="coverImage"
                      value={formData.coverImage}
                      onChange={handleInputChange}
                      placeholder="/images/collection-cover.jpg"
                      className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                      Visibility
                    </label>
                    <div className="flex gap-4">
                      {[
                        { value: 'public', label: 'Public', icon: Eye },
                        { value: 'hidden', label: 'Hidden', icon: EyeOff }
                      ].map(option => (
                        <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name="visibility"
                            value={option.value}
                            checked={formData.visibility === option.value}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          <div className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                            formData.visibility === option.value
                              ? "bg-gold border-gold"
                              : "border-taupe/40 dark:border-border"
                          }`}>
                            {formData.visibility === option.value && <Check className="w-3 h-3 text-ink" />}
                          </div>
                          <span className="font-body text-[12px] text-ink dark:text-foreground">
                            {option.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-3">
                      Assign Products ({formData.productIds.length} selected)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-2 border border-taupe/20 dark:border-border">
                      {products.map(product => (
                        <label
                          key={product.id}
                          className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
                            formData.productIds.includes(product.id)
                              ? 'bg-gold/10 border border-gold'
                              : 'bg-taupe/5 border border-transparent hover:border-taupe/30'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={formData.productIds.includes(product.id)}
                            onChange={() => handleProductToggle(product.id)}
                            className="sr-only"
                          />
                          <div className="w-8 h-8 bg-taupe/20 rounded overflow-hidden shrink-0">
                            {product.image_url ? (
                              <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Layers className="w-3 h-3 text-taupe/40" />
                              </div>
                            )}
                          </div>
                          <span className="text-[10px] text-ink dark:text-foreground truncate">
                            {product.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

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
                    {editingCollection ? "Update Collection" : "Create Collection"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-ink/80" onClick={() => setDeleteConfirm(null)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              className="relative bg-ivory dark:bg-card w-full max-w-sm p-6 text-center"
            >
              <Trash2 className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="font-heading text-xl text-ink dark:text-foreground mb-2">Delete Collection?</h3>
              <p className="font-body text-[13px] text-ink/60 dark:text-muted-foreground/70 mb-6">
                This will remove the collection. Products will not be deleted.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 border border-taupe/40 py-3 font-body text-[11px] tracking-widest uppercase"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 bg-red-500 text-white py-3 font-body text-[11px] tracking-widest uppercase"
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