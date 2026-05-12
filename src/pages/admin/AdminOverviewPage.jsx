import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Tag,
  Eye,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { useAdminData } from "@/lib/AdminDataContext";

const LINE_COLORS = {
  'darc-again': '#D4AF37',
  'be-holier': '#8B7355',
  'order-again': '#C9A9A6'
};

export default function AdminOverviewPage() {
  const { products, lines, collections, orders, customers } = useAdminData();
  const chartRef = useRef(null);
  const pieChartRef = useRef(null);

  // Calculate KPIs
  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  
  const ordersThisMonth = orders.length;
  const activeLines = lines.filter(l => l.status === 'active').length;
  const topSellingProduct = products.find(p => p.is_featured) || products[0];

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const shippedOrders = orders.filter(o => o.status === 'shipped').length;
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length;

  useEffect(() => {
    // Initialize charts when DOM is ready
    initCharts();
  }, [products, orders]);

  const initCharts = () => {
    // Sales by Brand/Line Chart (Simple bar representation)
    const lineData = lines.map(line => {
      const lineProducts = products.filter(p => p.brand === line.id);
      const productIds = lineProducts.map(p => p.id);
      const lineOrders = orders.filter(o => 
        o.items.some(item => productIds.includes(item.productId))
      );
      return {
        name: line.name,
        revenue: lineOrders.reduce((sum, o) => sum + o.total, 0),
        color: LINE_COLORS[line.id] || '#D4AF37'
      };
    });

    // Render simple bar chart
    if (chartRef.current) {
      chartRef.current.innerHTML = '';
      const maxRevenue = Math.max(...lineData.map(d => d.revenue)) || 1;
      
      lineData.forEach((item, index) => {
        const bar = document.createElement('div');
        bar.className = 'flex items-center gap-3 mb-3';
        bar.innerHTML = `
          <span class="text-[10px] text-ink/60 dark:text-muted-foreground w-24 truncate">${item.name}</span>
          <div class="flex-1 bg-taupe/10 dark:bg-muted h-6 rounded overflow-hidden">
            <div class="h-full bg-gold rounded" style="width: ${(item.revenue / maxRevenue) * 100}%"></div>
          </div>
          <span class="text-[11px] text-ink dark:text-foreground font-medium w-20 text-right">₦${item.revenue.toLocaleString()}</span>
        `;
        chartRef.current.appendChild(bar);
      });
    }

    // Traffic Sources (pie representation)
    if (pieChartRef.current) {
      const sources = [
        { name: 'TikTok', value: 45, color: '#000000' },
        { name: 'Instagram', value: 30, color: '#E1306C' },
        { name: 'Direct', value: 15, color: '#D4AF37' },
        { name: 'Other', value: 10, color: '#8B7355' }
      ];
      
      let cumulative = 0;
      const conicGradient = sources.map(s => {
        const start = cumulative;
        cumulative += s.value;
        return `${s.color} ${start}% ${cumulative}%`;
      }).join(', ');

      pieChartRef.current.style.background = `conic-gradient(${conicGradient})`;
    }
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

  const getBrandBadge = (brandId) => {
    const brand = lines.find(l => l.id === brandId);
    return {
      label: brand?.name || brandId,
      color: LINE_COLORS[brandId] || '#D4AF37'
    };
  };

  const stats = [
    {
      icon: DollarSign,
      label: "Total Revenue",
      value: `₦${totalRevenue.toLocaleString()}`,
      change: '+12%',
      positive: true
    },
    {
      icon: ShoppingCart,
      label: "Orders This Month",
      value: ordersThisMonth,
      change: '+5%',
      positive: true
    },
    {
      icon: Package,
      label: "Total Products",
      value: products.length,
      change: '+2',
      positive: true
    },
    {
      icon: Tag,
      label: "Active Lines",
      value: activeLines,
      change: '0',
      positive: true
    },
    {
      icon: Eye,
      label: "Visitors",
      value: '2,847',
      change: '+18%',
      positive: true
    },
    {
      icon: TrendingUp,
      label: "Top Product",
      value: topSellingProduct?.name?.split(' ').slice(0, 2).join(' ') || 'N/A',
      change: '+8%',
      positive: true
    }
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-3xl text-ink dark:text-foreground">
          Dashboard Overview
        </h1>
        <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-1">
          Welcome back, Ms. Wonu ✨
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-4 md:p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon className="w-5 h-5 text-gold" />
              <span className={`flex items-center gap-1 text-[10px] font-medium ${
                stat.positive ? 'text-green-600' : 'text-red-500'
              }`}>
                {stat.change.startsWith('+') ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {stat.change}
              </span>
            </div>
            <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-1">
              {stat.label}
            </p>
            <p className="font-heading text-lg md:text-xl text-ink dark:text-foreground truncate">
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Brand */}
        <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
          <h3 className="font-heading text-lg text-ink dark:text-foreground mb-4">
            Revenue by Brand/Line
          </h3>
          <div ref={chartRef} className="space-y-2" />
        </div>

        {/* Traffic Sources */}
        <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
          <h3 className="font-heading text-lg text-ink dark:text-foreground mb-4">
            Traffic Sources
          </h3>
          <div className="flex items-center gap-6">
            <div 
              ref={pieChartRef}
              className="w-32 h-32 rounded-full"
              style={{ background: 'conic-gradient(#000000 0% 45%, #E1306C 45% 75%, #D4AF37 75% 90%, #8B7355 90% 100%)' }}
            />
            <div className="flex-1 space-y-2">
              {[
                { name: 'TikTok', color: '#000000', percent: 45 },
                { name: 'Instagram', color: '#E1306C', percent: 30 },
                { name: 'Direct', color: '#D4AF37', percent: 15 },
                { name: 'Other', color: '#8B7355', percent: 10 }
              ].map(source => (
                <div key={source.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                    <span className="text-[11px] text-ink/60 dark:text-muted-foreground">{source.name}</span>
                  </div>
                  <span className="text-[11px] font-medium text-ink dark:text-foreground">{source.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border">
          <div className="px-6 py-4 border-b border-taupe/20 dark:border-border flex items-center justify-between">
            <h3 className="font-heading text-lg text-ink dark:text-foreground">
              Recent Orders
            </h3>
            <Link 
              to="/admin/orders" 
              className="font-body text-[10px] text-gold hover:text-gold/80 transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-taupe/10 dark:border-border/50">
                  <th className="text-left px-4 md:px-6 py-3 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                    Order
                  </th>
                  <th className="text-left px-4 md:px-6 py-3 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                    Customer
                  </th>
                  <th className="text-left px-4 md:px-6 py-3 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                    Items
                  </th>
                  <th className="text-left px-4 md:px-6 py-3 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                    Amount
                  </th>
                  <th className="text-left px-4 md:px-6 py-3 font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => {
                  const brand = getBrandBadge(order.items[0]?.productId ? 
                    products.find(p => p.id === order.items[0].productId)?.brand : 'darc-again');
                  return (
                    <tr 
                      key={order.id} 
                      className="border-b border-taupe/10 dark:border-border/50 hover:bg-taupe/5 dark:hover:bg-muted/50 transition-colors"
                    >
                      <td className="px-4 md:px-6 py-3">
                        <span className="font-body text-[11px] text-ink dark:text-foreground">
                          {order.id}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-3">
                        <span className="font-body text-[11px] text-ink dark:text-foreground">
                          {order.customer}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-3">
                        <div className="flex items-center gap-1">
                          {order.items.length > 1 && (
                            <span 
                              className="text-[9px] px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: `${brand.color}20`, color: brand.color }}
                            >
                              {order.items.length} items
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-3">
                        <span className="font-heading text-[12px] text-gold">
                          ₦{order.total.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-3">
                        <span className={`font-body text-[9px] tracking-wider uppercase px-2 py-1 rounded ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border">
          <div className="px-6 py-4 border-b border-taupe/20 dark:border-border flex items-center justify-between">
            <h3 className="font-heading text-lg text-ink dark:text-foreground">
              Top Products
            </h3>
            <Link 
              to="/admin/products" 
              className="font-body text-[10px] text-gold hover:text-gold/80 transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 p-4">
            {products.filter(p => p.is_featured).slice(0, 4).map(product => {
              const brand = getBrandBadge(product.brand);
              return (
                <div 
                  key={product.id}
                  className="group p-3 border border-taupe/10 dark:border-border/50 hover:border-gold transition-colors"
                >
                  <div className="aspect-square bg-taupe/10 dark:bg-muted mb-3 overflow-hidden">
                    {product.image_url ? (
                      <img 
                        src={product.image_url} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-8 h-8 text-taupe/30" />
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <span 
                      className="text-[8px] px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: `${brand.color}20`, color: brand.color }}
                    >
                      {brand.label}
                    </span>
                    <p className="font-body text-[11px] text-ink dark:text-foreground truncate">
                      {product.name}
                    </p>
                    <p className="font-heading text-sm text-gold">
                      ₦{product.price_ngn?.toLocaleString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Order Status Summary */}
      <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
        <h3 className="font-heading text-lg text-ink dark:text-foreground mb-4">
          Order Status Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { status: 'Pending', count: pendingOrders, color: 'bg-orange-500' },
            { status: 'Shipped', count: shippedOrders, color: 'bg-blue-500' },
            { status: 'Delivered', count: deliveredOrders, color: 'bg-green-500' },
            { status: 'Total', count: orders.length, color: 'bg-gold' }
          ].map(item => (
            <div 
              key={item.status}
              className="p-4 bg-taupe/5 dark:bg-muted text-center"
            >
              <p className="font-heading text-2xl text-ink dark:text-foreground mb-1">
                {item.count}
              </p>
              <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70">
                {item.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}