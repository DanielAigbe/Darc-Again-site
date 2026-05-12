import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  ShoppingCart,
  DollarSign,
  Users,
  Package,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { useAdminData } from "@/lib/AdminDataContext";

const LINE_COLORS = {
  'darc-again': '#D4AF37',
  'be-holier': '#8B7355',
  'order-again': '#C9A9A6'
};

export default function AdminAnalyticsPage() {
  const { products, lines, orders, customers } = useAdminData();
  
  const revenueChartRef = useRef(null);
  const lineChartRef = useRef(null);

  // Calculate analytics data
  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const avgOrderValue = totalRevenue / orders.length || 0;
  const conversionRate = 3.2; // Placeholder
  const returningCustomers = 42; // Placeholder

  // Monthly revenue data (mock)
  const monthlyData = [
    { month: 'Oct', revenue: 450000 },
    { month: 'Nov', revenue: 520000 },
    { month: 'Dec', revenue: 780000 },
    { month: 'Jan', revenue: 620000 },
    { month: 'Feb', revenue: 480000 },
    { month: 'Mar', revenue: 550000 },
  ];

  // Sales by line
  const salesByLine = lines.map(line => {
    const lineProducts = products.filter(p => p.brand === line.id);
    const productIds = lineProducts.map(p => p.id);
    const lineOrders = orders.filter(o => 
      o.items.some(item => productIds.includes(item.productId))
    );
    return {
      name: line.name,
      revenue: lineOrders.reduce((sum, o) => sum + o.total, 0),
      orders: lineOrders.length,
      color: LINE_COLORS[line.id]
    };
  });

  useEffect(() => {
    renderCharts();
  }, [orders, products, lines]);

  const renderCharts = () => {
    // Revenue Trend Chart
    if (revenueChartRef.current) {
      const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));
      revenueChartRef.current.innerHTML = '';
      
      monthlyData.forEach((data, index) => {
        const bar = document.createElement('div');
        bar.className = 'flex-1 flex flex-col items-center';
        bar.innerHTML = `
          <div class="w-full bg-taupe/10 dark:bg-muted rounded-t h-40 relative group">
            <div class="absolute bottom-0 left-0 right-0 bg-gold rounded-t transition-all duration-500" style="height: ${(data.revenue / maxRevenue) * 100}%">
              <div class="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-ink text-ivory text-[10px] px-2 py-1 rounded whitespace-nowrap transition-opacity">
                ₦${data.revenue.toLocaleString()}
              </div>
            </div>
          </div>
          <span class="text-[10px] text-ink/50 dark:text-muted-foreground/70 mt-2">${data.month}</span>
        `;
        revenueChartRef.current.appendChild(bar);
      });
    }

    // Line Sales Chart
    if (lineChartRef.current) {
      const maxRevenue = Math.max(...salesByLine.map(d => d.revenue)) || 1;
      lineChartRef.current.innerHTML = '';
      
      salesByLine.forEach((data) => {
        const bar = document.createElement('div');
        bar.className = 'flex items-center gap-3 mb-3';
        bar.innerHTML = `
          <span class="text-[10px] text-ink/60 dark:text-muted-foreground w-28 truncate">${data.name}</span>
          <div class="flex-1 bg-taupe/10 dark:bg-muted h-6 rounded overflow-hidden">
            <div class="h-full rounded" style="width: ${(data.revenue / maxRevenue) * 100}%; background-color: ${data.color}"></div>
          </div>
          <span class="text-[11px] text-ink dark:text-foreground font-medium w-20 text-right">₦${data.revenue.toLocaleString()}</span>
        `;
        lineChartRef.current.appendChild(bar);
      });
    }
  };

  const stats = [
    {
      icon: DollarSign,
      label: "Total Revenue",
      value: `₦${totalRevenue.toLocaleString()}`,
      change: '+12.5%',
      positive: true,
      subtext: 'vs last month'
    },
    {
      icon: ShoppingCart,
      label: "Total Orders",
      value: orders.length,
      change: '+8.2%',
      positive: true,
      subtext: 'vs last month'
    },
    {
      icon: Users,
      label: "Customers",
      value: customers.length,
      change: '+15.3%',
      positive: true,
      subtext: 'new customers'
    },
    {
      icon: Eye,
      label: "Page Views",
      value: '12,847',
      change: '+23.1%',
      positive: true,
      subtext: 'vs last month'
    },
    {
      icon: TrendingUp,
      label: "Conversion Rate",
      value: `${conversionRate}%`,
      change: '-0.4%',
      positive: false,
      subtext: 'vs last month'
    },
    {
      icon: Package,
      label: "Avg. Order Value",
      value: `₦${Math.round(avgOrderValue).toLocaleString()}`,
      change: '+5.7%',
      positive: true,
      subtext: 'vs last month'
    }
  ];

  const topProducts = [...products]
    .sort((a, b) => (b.price_ngn || 0) - (a.price_ngn || 0))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-3xl text-ink dark:text-foreground">
          Analytics
        </h1>
        <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-1">
          Track your store performance and insights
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
            className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon className="w-5 h-5 text-gold" />
              <span className={`flex items-center gap-0.5 text-[10px] font-medium ${
                stat.positive ? 'text-green-600' : 'text-red-500'
              }`}>
                {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <p className="font-body text-[9px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-1">
              {stat.label}
            </p>
            <p className="font-heading text-xl text-ink dark:text-foreground">
              {stat.value}
            </p>
            <p className="font-body text-[9px] text-ink/30 dark:text-muted-foreground/50 mt-1">
              {stat.subtext}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-lg text-ink dark:text-foreground">
              Revenue Trend
            </h3>
            <div className="flex gap-2">
              {['6M', '1Y', 'All'].map(period => (
                <button
                  key={period}
                  className={`px-3 py-1 font-body text-[10px] tracking-wider ${
                    period === '6M' 
                      ? 'bg-gold text-ink' 
                      : 'text-ink/40 hover:text-ink'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div ref={revenueChartRef} className="flex items-end h-40 gap-2" />
        </div>

        {/* Sales by Line */}
        <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
          <h3 className="font-heading text-lg text-ink dark:text-foreground mb-6">
            Sales by Brand Line
          </h3>
          <div ref={lineChartRef} className="space-y-2" />
        </div>
      </div>

      {/* Top Products & Traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border">
          <div className="px-6 py-4 border-b border-taupe/20 dark:border-border">
            <h3 className="font-heading text-lg text-ink dark:text-foreground">
              Top Products by Revenue
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {topProducts.map((product, index) => {
              const brand = lines.find(l => l.id === product.brand);
              return (
                <div key={product.id} className="flex items-center gap-4">
                  <span className="font-heading text-lg text-ink/20 dark:text-muted-foreground/30 w-6">
                    {index + 1}
                  </span>
                  <div className="w-12 h-12 bg-taupe/10 dark:bg-muted rounded overflow-hidden">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-5 h-5 text-taupe/30" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-[12px] text-ink dark:text-foreground truncate">
                      {product.name}
                    </p>
                    <span 
                      className="text-[9px] px-1.5 py-0.5 rounded"
                      style={{ 
                        backgroundColor: `${LINE_COLORS[product.brand] || '#D4AF37'}20`, 
                        color: LINE_COLORS[product.brand] || '#D4AF37' 
                      }}
                    >
                      {brand?.name || product.brand}
                    </span>
                  </div>
                  <span className="font-heading text-[14px] text-gold">
                    ₦{product.price_ngn?.toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
          <h3 className="font-heading text-lg text-ink dark:text-foreground mb-6">
            Traffic Sources
          </h3>
          <div className="space-y-4">
            {[
              { source: 'TikTok', visitors: 5780, percentage: 45, color: '#000000' },
              { source: 'Instagram', visitors: 3420, percentage: 27, color: '#E1306C' },
              { source: 'Direct', visitors: 1980, percentage: 15, color: '#D4AF37' },
              { source: 'Google Search', visitors: 1140, percentage: 9, color: '#4285F4' },
              { source: 'Other', visitors: 527, percentage: 4, color: '#8B7355' }
            ].map(item => (
              <div key={item.source} className="flex items-center gap-4">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-body text-[12px] text-ink dark:text-foreground">
                      {item.source}
                    </span>
                    <span className="font-body text-[11px] text-ink/60 dark:text-muted-foreground/70">
                      {item.visitors.toLocaleString()} visitors
                    </span>
                  </div>
                  <div className="h-1.5 bg-taupe/10 dark:bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full"
                      style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
                <span className="font-heading text-[12px] text-ink dark:text-foreground w-10 text-right">
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Insights */}
      <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6">
        <h3 className="font-heading text-lg text-ink dark:text-foreground mb-6">
          Customer Insights
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'New Customers', value: '68%', subtext: 'of total' },
            { label: 'Returning', value: '32%', subtext: 'of total' },
            { label: 'Avg. Sessions', value: '3.2', subtext: 'per user' },
            { label: 'Bounce Rate', value: '42%', subtext: 'industry avg 45%' }
          ].map(item => (
            <div key={item.label} className="p-4 bg-taupe/5 dark:bg-muted">
              <p className="font-body text-[10px] tracking-widest uppercase text-ink/50 dark:text-muted-foreground/70 mb-2">
                {item.label}
              </p>
              <p className="font-heading text-2xl text-ink dark:text-foreground">
                {item.value}
              </p>
              <p className="font-body text-[9px] text-ink/40 dark:text-muted-foreground/50">
                {item.subtext}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}