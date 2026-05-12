import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Search,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  ShoppingBag,
  ChevronRight
} from "lucide-react";
import { useAdminData } from "@/lib/AdminDataContext";

export default function AdminCustomersPage() {
  const { customers, orders } = useAdminData();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  const filteredCustomers = customers
    .filter(customer => 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'recent') return new Date(b.joinDate) - new Date(a.joinDate);
      if (sortBy === 'spent') return b.totalSpent - a.totalSpent;
      if (sortBy === 'orders') return b.totalOrders - a.totalOrders;
      return 0;
    });

  const getCustomerOrders = (customerId) => {
    return orders.filter(o => o.customer === customers.find(c => c.id === customerId)?.name);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpent, 0);
  const avgSpent = totalRevenue / customers.length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-ink dark:text-foreground">
            Customers
          </h1>
          <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-1">
            {customers.length} registered customers
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'Total Customers', value: customers.length },
          { icon: DollarSign, label: 'Total Revenue', value: `₦${totalRevenue.toLocaleString()}` },
          { icon: ShoppingBag, label: 'Avg. Order Value', value: `₦${Math.round(avgSpent).toLocaleString()}` },
          { icon: Calendar, label: 'New This Month', value: customers.filter(c => new Date(c.joinDate) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length }
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-4"
          >
            <stat.icon className="w-5 h-5 text-gold mb-2" />
            <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-1">
              {stat.label}
            </p>
            <p className="font-heading text-xl text-ink dark:text-foreground">
              {stat.value}
            </p>
          </motion.div>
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
              placeholder="Search customers..."
              className="w-full bg-transparent border border-taupe/30 dark:border-border pl-10 pr-4 py-2.5 font-body text-[13px] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent border border-taupe/30 dark:border-border px-4 py-2.5 font-body text-[13px] text-ink dark:text-foreground focus:outline-none focus:border-gold transition-colors"
          >
            <option value="recent">Most Recent</option>
            <option value="spent">Highest Spent</option>
            <option value="orders">Most Orders</option>
          </select>
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map((customer, i) => (
          <motion.div
            key={customer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-5 hover:border-gold/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                <span className="font-heading text-lg text-gold">
                  {customer.name.charAt(0)}
                </span>
              </div>
              <span className="font-body text-[9px] text-ink/40 dark:text-muted-foreground/50">
                Since {formatDate(customer.joinDate)}
              </span>
            </div>

            <h3 className="font-heading text-lg text-ink dark:text-foreground mb-3">
              {customer.name}
            </h3>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-ink/60 dark:text-muted-foreground/70">
                <Mail className="w-3.5 h-3.5" />
                <span className="font-body text-[11px]">{customer.email}</span>
              </div>
              {customer.phone && (
                <div className="flex items-center gap-2 text-ink/60 dark:text-muted-foreground/70">
                  <Phone className="w-3.5 h-3.5" />
                  <span className="font-body text-[11px]">{customer.phone}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-taupe/20 dark:border-border">
              <div>
                <p className="font-body text-[9px] tracking-widest uppercase text-ink/40 dark:text-muted-foreground/50 mb-1">
                  Orders
                </p>
                <p className="font-heading text-lg text-ink dark:text-foreground">
                  {customer.totalOrders}
                </p>
              </div>
              <div>
                <p className="font-body text-[9px] tracking-widest uppercase text-ink/40 dark:text-muted-foreground/50 mb-1">
                  Total Spent
                </p>
                <p className="font-heading text-lg text-gold">
                  ₦{customer.totalSpent.toLocaleString()}
                </p>
              </div>
            </div>
          </motion.div>
        ))}

        {filteredCustomers.length === 0 && (
          <div className="col-span-full text-center py-12">
            <Users className="w-12 h-12 text-taupe/30 mx-auto mb-4" />
            <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70">
              No customers found
            </p>
          </div>
        )}
      </div>
    </div>
  );
}