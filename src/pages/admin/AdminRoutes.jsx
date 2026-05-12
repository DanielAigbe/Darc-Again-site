import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AdminDataProvider } from "@/lib/AdminDataContext";
import AdminLoginPage from "./AdminLoginPage";
import AdminLayout from "./AdminLayout";
import AdminOverviewPage from "./AdminOverviewPage";
import AdminProductsPage from "./AdminProductsPage";
import AdminCollectionsPage from "./AdminCollectionsPage";
import AdminLinesPage from "./AdminLinesPage";
import AdminOrdersPage from "./AdminOrdersPage";
import AdminCustomersPage from "./AdminCustomersPage";
import AdminAnalyticsPage from "./AdminAnalyticsPage";
import AdminSettingsPage from "./AdminSettingsPage";

const AdminRoutes = () => {
  return (
    <AdminDataProvider>
      <Routes>
        <Route path="/login" element={<AdminLoginPage />} />
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<AdminOverviewPage />} />
          <Route path="/products" element={<AdminProductsPage />} />
          <Route path="/collections" element={<AdminCollectionsPage />} />
          <Route path="/lines" element={<AdminLinesPage />} />
          <Route path="/orders" element={<AdminOrdersPage />} />
          <Route path="/customers" element={<AdminCustomersPage />} />
          <Route path="/analytics" element={<AdminAnalyticsPage />} />
          <Route path="/settings" element={<AdminSettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </AdminDataProvider>
  );
};

export default AdminRoutes;