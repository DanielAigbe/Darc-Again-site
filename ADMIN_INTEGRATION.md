# DARĆ AGAIN Admin Dashboard - Integration Guide

## Overview

Your new admin dashboard is fully functional and connected to the same localStorage as your public site. Here's how it works:

### Current Setup (Demo Mode)

Both the **public site** and **admin dashboard** share the same localStorage keys:
- `darcAdminProducts` / `darcProducts` - Products
- `darcAdminLines` - Brand lines  
- `darcAdminCollections` - Collections
- `darcAdminOrders` - Orders
- `darcAdminCustomers` - Customers
- `darcAdminAuth` - Admin authentication

### How Products Sync Automatically

When you add/edit/delete products in the admin dashboard, they're saved to localStorage. The public ShopPage already reads from `darcProducts`:

```javascript
// ShopPage.jsx already does this:
const savedProducts = localStorage.getItem("darcProducts");
if (savedProducts) {
  setProducts(JSON.parse(savedProducts));
}
```

**To ensure products sync from admin, update ShopPage to use `darcAdminProducts`:**

```javascript
useEffect(() => {
  // Try admin products first, fallback to default
  const adminProducts = localStorage.getItem("darcAdminProducts");
  const legacyProducts = localStorage.getItem("darcProducts");
  
  if (adminProducts) {
    setProducts(JSON.parse(adminProducts));
  } else if (legacyProducts) {
    setProducts(JSON.parse(legacyProducts));
  } else {
    setProducts(productsData);
  }
}, []);
```

### Routes

- **Admin Login**: `/admin/login` (PIN: 2024)
- **Dashboard**: `/admin/dashboard`
- **Products**: `/admin/products`
- **Collections**: `/admin/collections`
- **Lines/Brands**: `/admin/lines`
- **Orders**: `/admin/orders`
- **Customers**: `/admin/customers`
- **Analytics**: `/admin/analytics`
- **Settings**: `/admin/settings`

### Production Migration Guide

When you're ready to move from localStorage to a real backend:

1. **Choose a Backend**: Firebase, Supabase, or a headless CMS (Contentful, Strapi)

2. **Update AdminDataContext.jsx** - Replace localStorage with API calls:
   ```javascript
   // Example for Supabase:
   const loadData = async () => {
     const { data: products } = await supabase.from('products').select('*');
     setProducts(products);
   };
   ```

3. **Add Authentication**: Replace simple PIN with secure auth:
   ```javascript
   // Use Supabase Auth, Firebase Auth, or JWT
   const { data, error } = await supabase.auth.signInWithPassword({
     email: userEmail,
     password: userPassword
   });
   ```

4. **Add Real-time Updates**: Use Supabase Realtime or Firebase listeners to keep data in sync

### Security Note

⚠️ **Important**: The current PIN-based auth (2024) is for DEMO ONLY. Before going to production:
- Implement proper authentication (Supabase Auth, Firebase, or JWT)
- Add role-based access control
- Never expose sensitive operations without backend validation

### Customizing for Ms. Wonu

The dashboard is personalized with:
- "Welcome back, Ms. Wonu ✨" messaging
- DARĆ AGAIN branding throughout
- Gold/ivory/ink color scheme
- Elegant typography (Playfair Display + Montserrat)
- Full dark mode support

### Files Created

- `src/lib/AdminDataContext.jsx` - Shared data management
- `src/pages/admin/AdminLoginPage.jsx` - PIN login
- `src/pages/admin/AdminLayout.jsx` - Sidebar layout
- `src/pages/admin/AdminOverviewPage.jsx` - Dashboard KPIs
- `src/pages/admin/AdminProductsPage.jsx` - Full CRUD
- `src/pages/admin/AdminCollectionsPage.jsx` - Collections
- `src/pages/admin/AdminLinesPage.jsx` - Brand lines
- `src/pages/admin/AdminOrdersPage.jsx` - Order management
- `src/pages/admin/AdminCustomersPage.jsx` - Customer list
- `src/pages/admin/AdminAnalyticsPage.jsx` - Charts & stats
- `src/pages/admin/AdminSettingsPage.jsx` - Preferences
- `src/pages/admin/AdminRoutes.jsx` - Route definitions