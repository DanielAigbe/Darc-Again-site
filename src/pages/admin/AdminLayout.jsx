import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  Layers,
  Tag,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Sun,
  Moon
} from "lucide-react";
import { useAdminData } from "@/lib/AdminDataContext";

const ADMIN_PIN = "2024";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, path: "/admin/dashboard" },
  { id: "products", label: "Products", icon: Package, path: "/admin/products" },
  { id: "collections", label: "Collections", icon: Layers, path: "/admin/collections" },
  { id: "lines", label: "Lines / Brands", icon: Tag, path: "/admin/lines" },
  { id: "orders", label: "Orders", icon: ShoppingCart, path: "/admin/orders" },
  { id: "customers", label: "Customers", icon: Users, path: "/admin/customers" },
  { id: "analytics", label: "Analytics", icon: BarChart3, path: "/admin/analytics" },
  { id: "settings", label: "Settings", icon: Settings, path: "/admin/settings" },
];

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { products, lines, collections, orders, customers } = useAdminData();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("darcAdminAuth");
    if (auth !== "true") {
      navigate("/admin/login");
    } else {
      setIsAuthenticated(true);
    }

    // Check dark mode
    if (typeof window !== "undefined") {
      const isDark = document.documentElement.classList.contains("dark");
      setIsDarkMode(isDark);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("darcAdminAuth");
    navigate("/admin/login");
  };

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setIsDarkMode(!isDarkMode);
  };

  const getCurrentPage = () => {
    const path = location.pathname;
    const current = navItems.find(item => path.startsWith(item.path));
    return current?.label || "Dashboard";
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="bg-ivory dark:bg-background min-h-screen">
      {/* Header */}
      <header className="bg-ink text-ivory sticky top-0 z-50">
        <div className="max-w-full mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-ivory/10 transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link to="/admin/dashboard" className="flex items-center gap-3">
              <span className="font-heading text-lg tracking-[0.15em]">
                DARĆ AGAIN
              </span>
              <span className="bg-gold text-ink text-[9px] tracking-widest uppercase px-2 py-0.5 font-body hidden sm:inline-block">
                Admin
              </span>
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className="p-2 hover:bg-ivory/10 transition-colors rounded-full"
              title={isDarkMode ? "Light Mode" : "Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              to="/"
              className="font-body text-[11px] text-ivory/60 hover:text-ivory transition-colors hidden sm:block"
            >
              View Site
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 font-body text-[11px] text-ivory/60 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:flex flex-col w-64 min-h-[calc(100vh-57px)] bg-white dark:bg-card border-r border-taupe/20 dark:border-border">
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 font-body text-[12px] tracking-wide transition-colors ${
                    isActive
                      ? "bg-gold/10 text-gold border-l-2 border-gold"
                      : "text-ink/60 dark:text-muted-foreground hover:bg-taupe/5 hover:text-ink dark:hover:bg-muted"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          
          {/* Quick Stats */}
          <div className="p-4 border-t border-taupe/20 dark:border-border">
            <p className="font-body text-[10px] tracking-widest uppercase text-ink/40 dark:text-muted-foreground/50 mb-3">
              Quick Stats
            </p>
            <div className="space-y-2 text-[11px]">
              <div className="flex justify-between">
                <span className="text-ink/50 dark:text-muted-foreground/70">Products</span>
                <span className="font-medium text-ink dark:text-foreground">{products.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/50 dark:text-muted-foreground/70">Orders</span>
                <span className="font-medium text-ink dark:text-foreground">{orders.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/50 dark:text-muted-foreground/70">Customers</span>
                <span className="font-medium text-ink dark:text-foreground">{customers.length}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-ink/50 z-40 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                className="fixed left-0 top-[57px] bottom-0 w-64 bg-white dark:bg-card border-r border-taupe/20 dark:border-border z-50 lg:hidden overflow-y-auto"
              >
                <nav className="p-4 space-y-1">
                  {navItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.path);
                    return (
                      <Link
                        key={item.id}
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 font-body text-[12px] tracking-wide transition-colors ${
                          isActive
                            ? "bg-gold/10 text-gold border-l-2 border-gold"
                            : "text-ink/60 dark:text-muted-foreground hover:bg-taupe/5 hover:text-ink"
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-57px)] p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}