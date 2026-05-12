import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  Sun,
  Moon,
  Globe,
  Bell,
  Shield,
  Database,
  Download,
  Upload,
  Trash2,
  Check,
  AlertTriangle
} from "lucide-react";

export default function AdminSettingsPage() {
  const [activeSection, setActiveSection] = useState("general");
  const [toast, setToast] = useState(null);
  const [settings, setSettings] = useState({
    darkMode: document.documentElement.classList.contains("dark"),
    currency: "NGN",
    timezone: "Africa/Lagos",
    emailNotifications: true,
    orderNotifications: true,
    marketingEmails: false
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    
    if (key === 'darkMode') {
      const html = document.documentElement;
      if (value) {
        html.classList.add('dark');
        localStorage.setItem("theme", "dark");
      } else {
        html.classList.remove('dark');
        localStorage.setItem("theme", "light");
      }
    }
    
    showToast("Settings updated");
  };

  const handleExportData = () => {
    const data = {
      products: localStorage.getItem('darcAdminProducts'),
      lines: localStorage.getItem('darcAdminLines'),
      collections: localStorage.getItem('darcAdminCollections'),
      orders: localStorage.getItem('darcAdminOrders'),
      customers: localStorage.getItem('darcAdminCustomers'),
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `darc-admin-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast("Data exported successfully");
  };

  const handleClearData = () => {
    if (confirm("Are you sure you want to clear all data? This cannot be undone.")) {
      localStorage.removeItem('darcAdminProducts');
      localStorage.removeItem('darcAdminLines');
      localStorage.removeItem('darcAdminCollections');
      localStorage.removeItem('darcAdminOrders');
      localStorage.removeItem('darcAdminCustomers');
      showToast("All data cleared. Refresh to reload defaults.");
    }
  };

  const sections = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'appearance', label: 'Appearance', icon: Sun },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'data', label: 'Data Management', icon: Database },
    { id: 'security', label: 'Security', icon: Shield }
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
      <div>
        <h1 className="font-heading text-3xl text-ink dark:text-foreground">
          Settings
        </h1>
        <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mt-1">
          Manage your dashboard preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 shrink-0">
          <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-2 space-y-1">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 font-body text-[12px] tracking-wide transition-colors ${
                  activeSection === section.id
                    ? "bg-gold/10 text-gold border-l-2 border-gold"
                    : "text-ink/60 dark:text-muted-foreground hover:bg-taupe/5 hover:text-ink"
                }`}
              >
                <section.icon className="w-4 h-4" />
                {section.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeSection === 'general' && (
            <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 space-y-6">
              <h3 className="font-heading text-lg text-ink dark:text-foreground">General Settings</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-taupe/10 dark:border-border">
                  <div>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">Currency</p>
                    <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">Display currency for prices</p>
                  </div>
                  <select
                    value={settings.currency}
                    onChange={(e) => handleSettingChange('currency', e.target.value)}
                    className="bg-transparent border border-taupe/30 dark:border-border px-4 py-2 font-body text-[12px] text-ink dark:text-foreground focus:outline-none focus:border-gold"
                  >
                    <option value="NGN">NGN (₦)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-taupe/10 dark:border-border">
                  <div>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">Timezone</p>
                    <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">Set your local timezone</p>
                  </div>
                  <select
                    value={settings.timezone}
                    onChange={(e) => handleSettingChange('timezone', e.target.value)}
                    className="bg-transparent border border-taupe/30 dark:border-border px-4 py-2 font-body text-[12px] text-ink dark:text-foreground focus:outline-none focus:border-gold"
                  >
                    <option value="Africa/Lagos">Africa/Lagos (GMT+1)</option>
                    <option value="Africa/Nairobi">Africa/Nairobi (GMT+3)</option>
                    <option value="Africa/Johannesburg">Africa/Johannesburg (GMT+2)</option>
                    <option value="UTC">UTC (GMT+0)</option>
                  </select>
                </div>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <p className="font-body text-[12px] text-blue-800 dark:text-blue-200">
                      Demo Mode Active
                    </p>
                    <p className="font-body text-[10px] text-blue-600 dark:text-blue-300 mt-1">
                      This dashboard uses localStorage for data. In production, connect to a backend like Supabase, Firebase, or a headless CMS.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 space-y-6">
              <h3 className="font-heading text-lg text-ink dark:text-foreground">Appearance</h3>
              
              <div className="flex items-center justify-between py-3 border-b border-taupe/10 dark:border-border">
                <div className="flex items-center gap-3">
                  {settings.darkMode ? <Moon className="w-5 h-5 text-gold" /> : <Sun className="w-5 h-5 text-gold" />}
                  <div>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">Dark Mode</p>
                    <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">Toggle dark theme</p>
                  </div>
                </div>
                <button
                  onClick={() => handleSettingChange('darkMode', !settings.darkMode)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.darkMode ? 'bg-gold' : 'bg-taupe/30 dark:bg-muted'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                    settings.darkMode ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 space-y-6">
              <h3 className="font-heading text-lg text-ink dark:text-foreground">Notifications</h3>
              
              {[
                { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email updates about your store' },
                { key: 'orderNotifications', label: 'Order Notifications', desc: 'Get notified when new orders come in' },
                { key: 'marketingEmails', label: 'Marketing Emails', desc: 'Receive tips and updates from DARĆ AGAIN' }
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-3 border-b border-taupe/10 dark:border-border">
                  <div>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">{item.label}</p>
                    <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange(item.key, !settings[item.key])}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      settings[item.key] ? 'bg-gold' : 'bg-taupe/30 dark:bg-muted'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                      settings[item.key] ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'data' && (
            <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 space-y-6">
              <h3 className="font-heading text-lg text-ink dark:text-foreground">Data Management</h3>
              
              <div className="space-y-4">
                <div className="p-4 border border-taupe/20 dark:border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <Download className="w-5 h-5 text-gold" />
                    <div>
                      <p className="font-body text-[13px] text-ink dark:text-foreground">Export Data</p>
                      <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">Download all your data as JSON</p>
                    </div>
                  </div>
                  <button
                    onClick={handleExportData}
                    className="border border-taupe/30 dark:border-border px-4 py-2 font-body text-[11px] tracking-widest uppercase text-ink/60 dark:text-muted-foreground hover:border-gold transition-colors"
                  >
                    Export All Data
                  </button>
                </div>

                <div className="p-4 border border-red-200 dark:border-red-900/30">
                  <div className="flex items-center gap-3 mb-3">
                    <Trash2 className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="font-body text-[13px] text-ink dark:text-foreground">Clear All Data</p>
                      <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">Remove all products, orders, and customers</p>
                    </div>
                  </div>
                  <button
                    onClick={handleClearData}
                    className="bg-red-500 text-white px-4 py-2 font-body text-[11px] tracking-widest uppercase hover:bg-red-600 transition-colors"
                  >
                    Clear Data
                  </button>
                </div>
              </div>

              <div className="p-4 bg-taupe/5 dark:bg-muted">
                <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">
                  <strong>Storage Used:</strong> {(
                    (localStorage.getItem('darcAdminProducts')?.length || 0) +
                    (localStorage.getItem('darcAdminLines')?.length || 0) +
                    (localStorage.getItem('darcAdminCollections')?.length || 0) +
                    (localStorage.getItem('darcAdminOrders')?.length || 0) +
                    (localStorage.getItem('darcAdminCustomers')?.length || 0)
                  ).toLocaleString()} bytes
                </p>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-6 space-y-6">
              <h3 className="font-heading text-lg text-ink dark:text-foreground">Security</h3>
              
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5" />
                  <div>
                    <p className="font-body text-[12px] text-orange-800 dark:text-orange-200">
                      Demo PIN: 2024
                    </p>
                    <p className="font-body text-[10px] text-orange-600 dark:text-orange-300 mt-1">
                      Change the PIN in AdminLoginPage.jsx for production. Implement secure authentication with JWT, Firebase Auth, or Supabase Auth.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-taupe/10 dark:border-border">
                  <div>
                    <p className="font-body text-[13px] text-ink dark:text-foreground">Session Timeout</p>
                    <p className="font-body text-[10px] text-ink/50 dark:text-muted-foreground/70">Auto logout after inactivity</p>
                  </div>
                  <select className="bg-transparent border border-taupe/30 dark:border-border px-4 py-2 font-body text-[12px] text-ink dark:text-foreground">
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>Never</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}