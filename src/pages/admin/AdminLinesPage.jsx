import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Tag,
  Edit2,
  Trash2,
  X,
  Check,
  Image,
  Eye,
  EyeOff
} from "lucide-react";
import { useAdminData } from "@/lib/AdminDataContext";

const DEFAULT_COLORS = ['#D4AF37', '#8B7355', '#C9A9A6', '#000000', '#4A4A4A'];

export default function AdminLinesPage() {
  const { lines, products, addLine, updateLine, deleteLine } = useAdminData();
  
  const [showModal, setShowModal] = useState(false);
  const [editingLine, setEditingLine] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    description: "",
    accentColor: "#D4AF37",
    heroImage: "",
    status: "active"
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      tagline: "",
      description: "",
      accentColor: "#D4AF37",
      heroImage: "",
      status: "active"
    });
    setEditingLine(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingLine) {
      updateLine(editingLine.id, formData);
      showToast("Line updated successfully");
    } else {
      addLine(formData);
      showToast("Line created successfully");
    }

    setShowModal(false);
    resetForm();
  };

  const handleEdit = (line) => {
    setEditingLine(line);
    setFormData({ ...line });
    setShowModal(true);
  };

  const handleDelete = (lineId) => {
    deleteLine(lineId);
    setDeleteConfirm(null);
    showToast("Line deleted successfully");
  };

  const getLineProductCount = (lineId) => {
    return products.filter(p => p.brand === lineId).length;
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
            Lines / Brands
          </h1>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-1">
            Manage your brand lines (DARĆ AGAIN, BE HOLIER, ORDER AGAIN)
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
          Add Line
        </button>
      </div>

      {/* Lines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lines.map((line) => {
          const productCount = getLineProductCount(line.id);
          return (
            <motion.div
              key={line.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-card border border-taupe/20 dark:border-border overflow-hidden group"
            >
              {/* Hero Image */}
              <div 
                className="aspect-video relative overflow-hidden"
                style={{ backgroundColor: `${line.accentColor}15` }}
              >
                {line.heroImage ? (
                  <img
                    src={line.heroImage}
                    alt={line.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Tag className="w-12 h-12" style={{ color: line.accentColor }} />
                  </div>
                )}
                <div 
                  className="absolute top-3 left-3 w-3 h-3 rounded-full"
                  style={{ backgroundColor: line.accentColor }}
                />
                <div className={`absolute top-3 right-3 px-2 py-1 rounded text-[9px] tracking-wider uppercase font-body ${
                  line.status === 'active' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-taupe text-ink/60'
                }`}>
                  {line.status}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-heading text-lg text-ink dark:text-foreground">
                      {line.name}
                    </h3>
                    <p className="font-body text-[11px] text-ink/40 dark:text-muted-foreground/50">
                      {line.tagline}
                    </p>
                  </div>
                </div>
                <p className="font-body text-[12px] text-ink/50 dark:text-muted-foreground/70 mb-4 line-clamp-2">
                  {line.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-body text-[10px] text-ink/40 dark:text-muted-foreground/50">
                    {productCount} products
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(line)}
                      className="p-2 text-ink/40 hover:text-gold transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(line.id)}
                      className="p-2 text-ink/40 hover:text-red-500 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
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
            Add New Line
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
                  {editingLine ? "Edit Line" : "Create Line"}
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Line Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. DARĆ AGAIN"
                        className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                        Tagline
                      </label>
                      <input
                        type="text"
                        name="tagline"
                        value={formData.tagline}
                        onChange={handleInputChange}
                        placeholder="e.g. Timeless Elegance"
                        className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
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
                      placeholder="Describe this brand line..."
                      className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                      Accent Color
                    </label>
                    <div className="flex gap-3 flex-wrap">
                      {DEFAULT_COLORS.map(color => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, accentColor: color }))}
                          className={`w-10 h-10 rounded-full transition-transform ${
                            formData.accentColor === color ? 'ring-2 ring-offset-2 ring-gold scale-110' : ''
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                      <input
                        type="color"
                        name="accentColor"
                        value={formData.accentColor}
                        onChange={handleInputChange}
                        className="w-10 h-10 rounded-full cursor-pointer border-0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                      Hero Image URL
                    </label>
                    <input
                      type="text"
                      name="heroImage"
                      value={formData.heroImage}
                      onChange={handleInputChange}
                      placeholder="/images/line-hero.jpg"
                      className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-3 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-body text-[10px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground mb-2">
                      Status
                    </label>
                    <div className="flex gap-4">
                      {[
                        { value: 'active', label: 'Active', icon: Eye },
                        { value: 'inactive', label: 'Inactive', icon: EyeOff }
                      ].map(option => (
                        <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name="status"
                            value={option.value}
                            checked={formData.status === option.value}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          <div className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                            formData.status === option.value
                              ? "bg-gold border-gold"
                              : "border-taupe/40 dark:border-border"
                          }`}>
                            {formData.status === option.value && <Check className="w-3 h-3 text-ink" />}
                          </div>
                          <span className="font-body text-[12px] text-ink dark:text-foreground">
                            {option.label}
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
                    {editingLine ? "Update Line" : "Create Line"}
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
              <h3 className="font-heading text-xl text-ink dark:text-foreground mb-2">Delete Line?</h3>
              <p className="font-body text-[13px] text-ink/60 dark:text-muted-foreground/70 mb-6">
                Products in this line will become unassigned.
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