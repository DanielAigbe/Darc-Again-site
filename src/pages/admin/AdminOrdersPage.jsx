import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Search,
  Package,
  Truck,
  CheckCircle,
  Clock,
  X,
  Eye,
  ChevronDown
} from "lucide-react";
import { useAdminData } from "@/lib/AdminDataContext";

const LINE_COLORS = {
  'darc-again': '#D4AF37',
  'be-holier': '#8B7355',
  'order-again': '#C9A9A6'
};

export default function AdminOrdersPage() {
  const { orders, products, lines, updateOrderStatus } = useAdminData();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    showToast(`Order ${orderId} marked as ${newStatus}`);
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: Clock,
      shipped: Truck,
      delivered: CheckCircle
    };
    return icons[status] || Clock;
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
      shipped: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    };
    return styles[status] || styles.pending;
  };

  const getProductBrand = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return { label: 'Unknown', color: '#888' };
    const brand = lines.find(l => l.id === product.brand);
    return {
      label: brand?.name || product.brand,
      color: LINE_COLORS[product.brand] || '#D4AF37'
    };
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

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
            Orders
          </h1>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-1">
            {orders.length} orders in total
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { status: 'pending', label: 'Pending', icon: Clock, count: orders.filter(o => o.status === 'pending').length },
          { status: 'shipped', label: 'Shipped', icon: Truck, count: orders.filter(o => o.status === 'shipped').length },
          { status: 'delivered', label: 'Delivered', icon: CheckCircle, count: orders.filter(o => o.status === 'delivered').length },
          { status: 'total', label: 'Total', icon: ShoppingCart, count: orders.length }
        ].map(stat => (
          <div
            key={stat.status}
            onClick={() => setFilterStatus(stat.status === 'total' ? 'all' : stat.status)}
            className={`bg-white dark:bg-card border p-4 cursor-pointer transition-colors ${
              filterStatus === (stat.status === 'total' ? 'all' : stat.status)
                ? 'border-gold'
                : 'border-taupe/20 dark:border-border hover:border-gold/50'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon className="w-5 h-5 text-gold" />
              <span className={`font-heading text-2xl text-ink dark:text-foreground ${
                stat.status === 'pending' ? 'text-orange-500' : 
                stat.status === 'shipped' ? 'text-blue-500' :
                stat.status === 'delivered' ? 'text-green-500' : ''
              }`}>
                {stat.count}
              </span>
            </div>
            <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Order ID, Customer, Email..."
              className="w-full bg-transparent border border-taupe/30 dark:border-border pl-10 pr-4 py-2.5 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          <div className="relative">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-transparent border border-taupe/30 dark:border-border px-4 py-2.5 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
            >
              <option value="all">All Status</option>
              {statusOptions.map(status => (
                <option key={status.value} value={status.value}>{status.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-taupe/20 dark:border-border bg-taupe/5 dark:bg-muted">
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Order ID
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Customer
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Items
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Total
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Status
                </th>
                <th className="text-left px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Date
                </th>
                <th className="text-right px-4 py-4 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <ShoppingCart className="w-12 h-12 text-taupe/30 mx-auto mb-4" />
                    <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70">
                      No orders found
                    </p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-taupe/10 dark:border-border/50 hover:bg-taupe/5 dark:hover:bg-muted/50 transition-colors"
                  >
                    <td className="px-4 py-4">
                      <span className="font-body text-[12px] text-ink dark:text-foreground font-medium">
                        {order.id}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="font-body text-[13px] text-ink dark:text-foreground">
                          {order.customer}
                        </p>
                        <p className="font-body text-[10px] text-ink/40 dark:text-muted-foreground/50">
                          {order.email}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1">
                        {order.items.slice(0, 2).map((item, idx) => {
                          const brand = getProductBrand(item.productId);
                          return (
                            <span
                              key={idx}
                              className="text-[9px] px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: `${brand.color}20`, color: brand.color }}
                            >
                              {item.name.substring(0, 15)}...
                            </span>
                          );
                        })}
                        {order.items.length > 2 && (
                          <span className="text-[9px] px-1.5 py-0.5 bg-taupe/20 text-ink/60 rounded">
                            +{order.items.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-heading text-[14px] text-gold">
                        ₦{order.total.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="relative inline-block">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className={`font-body text-[9px] tracking-wider uppercase px-2 py-1 rounded cursor-pointer appearance-none pr-6 ${getStatusBadge(order.status)}`}
                        >
                          {statusOptions.map(status => (
                            <option key={status.value} value={status.value}>{status.label}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none opacity-50" />
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-body text-[11px] text-ink/50 dark:text-muted-foreground/70">
                        {formatDate(order.date)}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 text-ink/40 hover:text-gold transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
              onClick={() => setSelectedOrder(null)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative bg-ivory dark:bg-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-ivory dark:bg-card border-b border-taupe/20 dark:border-border px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h2 className="font-heading text-xl text-ink dark:text-foreground">
                    Order Details
                  </h2>
                  <p className="font-body text-[11px] text-ink/50 dark:text-muted-foreground/70">
                    {selectedOrder.id}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 hover:bg-taupe/10 transition-colors"
                >
                  <X className="w-5 h-5 text-ink/60" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Customer Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-taupe/5 dark:bg-muted">
                    <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-1">
                      Customer
                    </p>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">
                      {selectedOrder.customer}
                    </p>
                    <p className="font-body text-[11px] text-ink/60 dark:text-muted-foreground/70">
                      {selectedOrder.email}
                    </p>
                  </div>
                  <div className="p-4 bg-taupe/5 dark:bg-muted">
                    <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-1">
                      Shipping Address
                    </p>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">
                      {selectedOrder.shippingAddress}
                    </p>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-3">
                    Order Items
                  </p>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item, idx) => {
                      const brand = getProductBrand(item.productId);
                      return (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 border border-taupe/20 dark:border-border"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-taupe/10 dark:bg-muted">
                              <Package className="w-full h-full p-2 text-taupe/50" />
                            </div>
                            <div>
                              <p className="font-body text-[12px] text-ink dark:text-foreground">
                                {item.name}
                              </p>
                              <span
                                className="text-[9px] px-1.5 py-0.5 rounded"
                                style={{ backgroundColor: `${brand.color}20`, color: brand.color }}
                              >
                                {brand.label}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-body text-[12px] text-ink/60 dark:text-muted-foreground/70">
                              {item.quantity} × ₦{item.price.toLocaleString()}
                            </p>
                            <p className="font-heading text-[13px] text-gold">
                              ₦{(item.quantity * item.price).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Status & Total */}
                <div className="flex items-center justify-between p-4 bg-ink text-ivory">
                  <div>
                    <p className="font-body text-[10px] tracking-widest uppercase opacity-60 mb-1">
                      Status
                    </p>
                    <div className="flex items-center gap-2">
                      {React.createElement(getStatusIcon(selectedOrder.status), { className: "w-4 h-4" })}
                      <span className="font-body text-[12px] capitalize">
                        {selectedOrder.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-body text-[10px] tracking-widest uppercase opacity-60 mb-1">
                      Total
                    </p>
                    <p className="font-heading text-xl text-gold">
                      ₦{selectedOrder.total.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Update Status */}
                <div>
                  <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-3">
                    Update Status
                  </p>
                  <div className="flex gap-2">
                    {statusOptions.map(status => (
                      <button
                        key={status.value}
                        onClick={() => handleStatusChange(selectedOrder.id, status.value)}
                        disabled={selectedOrder.status === status.value}
                        className={`flex-1 py-2 font-body text-[10px] tracking-widest uppercase border transition-colors ${
                          selectedOrder.status === status.value
                            ? 'border-gold bg-gold text-ink'
                            : 'border-taupe/30 dark:border-border text-ink/60 hover:border-gold'
                        }`}
                      >
                        {status.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}