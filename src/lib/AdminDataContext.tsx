import React, { createContext, useContext, useState, useEffect } from 'react';
import productsData from '@/data/products.json';

interface AdminDataContextType {
  products: any[];
  lines: any[];
  collections: any[];
  orders: any[];
  customers: any[];
  isLoading: boolean;
  addProduct: (product: any) => void;
  updateProduct: (id: string, updates: any) => void;
  deleteProduct: (id: string) => void;
  addLine: (line: any) => void;
  updateLine: (id: string, updates: any) => void;
  deleteLine: (id: string) => void;
  addCollection: (collection: any) => void;
  updateCollection: (id: string, updates: any) => void;
  deleteCollection: (id: string) => void;
  updateOrderStatus: (id: string, status: string) => void;
  addCustomer: (customer: any) => void;
  refreshData: () => void;
}

const AdminDataContext = createContext<AdminDataContextType | undefined>(undefined);

const defaultLines = [
  {
    id: 'darc-again',
    name: 'DARĆ AGAIN',
    tagline: 'Timeless Elegance',
    description: 'Flagship line featuring timeless classic bags with premium faux leather and gold hardware.',
    accentColor: '#D4AF37',
    heroImage: '/images/darc-hero.jpg',
    status: 'active'
  },
  {
    id: 'be-holier',
    name: 'BE HOLIER',
    tagline: 'Elevated Aspirational',
    description: 'Elevated aspirational pieces for the woman who wants more. Premium materials, statement designs.',
    accentColor: '#8B7355',
    heroImage: '/images/be-holier-hero.jpg',
    status: 'active'
  },
  {
    id: 'order-again',
    name: 'ORDER AGAIN',
    tagline: '5-Star Treats & Bundles',
    description: 'Playful "online 5-star restaurant" treats and bundles. Gift boxes, curated sets, and surprise packages.',
    accentColor: '#C9A9A6',
    heroImage: '/images/order-again-hero.jpg',
    status: 'active'
  }
];

const defaultCollections = [
  {
    id: 'prowl-bae',
    name: 'PROWL BAE',
    description: 'The signature collection featuring fierce, statement-making bags.',
    coverImage: '/images/collections/prowl-bae.jpg',
    productIds: ['p1', 'p2', 'p3', 'p4', 'p5'],
    visibility: 'public'
  },
  {
    id: 'leopard-prints',
    name: 'Leopard Prints',
    description: 'Wild and luxurious leopard print pieces.',
    coverImage: '/images/collections/leopard.jpg',
    productIds: ['p1', 'p5'],
    visibility: 'public'
  },
  {
    id: 'gift-boxes',
    name: 'Gift Boxes',
    description: 'Curated gift sets and bundles.',
    coverImage: '/images/collections/gift-boxes.jpg',
    productIds: [],
    visibility: 'public'
  }
];

const defaultOrders = [
  {
    id: 'ORD-001',
    customer: 'Chioma Adebayo',
    email: 'chioma.a@example.com',
    items: [
      { productId: 'p1', name: 'PROWL BAE Leopard Edition', quantity: 1, price: 52999 }
    ],
    total: 52999,
    status: 'pending',
    date: '2024-01-15T10:30:00Z',
    shippingAddress: 'Lagos, Nigeria'
  },
  {
    id: 'ORD-002',
    customer: 'Adaeze Okonkwo',
    email: 'adaeze.o@example.com',
    items: [
      { productId: 'p2', name: 'PROWL BAE Obsidian Classic', quantity: 2, price: 39999 }
    ],
    total: 79998,
    status: 'shipped',
    date: '2024-01-14T14:22:00Z',
    shippingAddress: 'Abuja, Nigeria'
  },
  {
    id: 'ORD-003',
    customer: 'Ngozi Eze',
    email: 'ngozi.e@example.com',
    items: [
      { productId: 'bh1', name: 'BE HOLIER Crystal Clutch', quantity: 1, price: 75999 }
    ],
    total: 75999,
    status: 'delivered',
    date: '2024-01-12T09:15:00Z',
    shippingAddress: 'Port Harcourt, Nigeria'
  },
  {
    id: 'ORD-004',
    customer: 'Funke Bakare',
    email: 'funke.b@example.com',
    items: [
      { productId: 'p3', name: 'PROWL BAE Burgundy Reign', quantity: 1, price: 44999 }
    ],
    total: 44999,
    status: 'pending',
    date: '2024-01-16T16:45:00Z',
    shippingAddress: 'Ibadan, Nigeria'
  },
  {
    id: 'ORD-005',
    customer: 'Amara Obi',
    email: 'amara.o@example.com',
    items: [
      { productId: 'p4', name: 'PROWL BAE Night Crossbody', quantity: 1, price: 36999 }
    ],
    total: 36999,
    status: 'shipped',
    date: '2024-01-13T11:00:00Z',
    shippingAddress: 'Lagos, Nigeria'
  }
];

const defaultCustomers = [
  {
    id: 'cust-1',
    name: 'Chioma Adebayo',
    email: 'chioma.a@example.com',
    phone: '+2348012345678',
    totalOrders: 3,
    totalSpent: 152997,
    joinDate: '2023-08-15T00:00:00Z'
  },
  {
    id: 'cust-2',
    name: 'Adaeze Okonkwo',
    email: 'adaeze.o@example.com',
    phone: '+2348012345679',
    totalOrders: 5,
    totalSpent: 324995,
    joinDate: '2023-05-20T00:00:00Z'
  },
  {
    id: 'cust-3',
    name: 'Ngozi Eze',
    email: 'ngozi.e@example.com',
    phone: '+2348012345680',
    totalOrders: 2,
    totalSpent: 113998,
    joinDate: '2023-11-10T00:00:00Z'
  },
  {
    id: 'cust-4',
    name: 'Funke Bakare',
    email: 'funke.b@example.com',
    phone: '+2348012345681',
    totalOrders: 1,
    totalSpent: 44999,
    joinDate: '2024-01-05T00:00:00Z'
  },
  {
    id: 'cust-5',
    name: 'Amara Obi',
    email: 'amara.o@example.com',
    phone: '+2348012345682',
    totalOrders: 4,
    totalSpent: 189996,
    joinDate: '2023-09-01T00:00:00Z'
  }
];

export function AdminDataProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState([]);
  const [lines, setLines] = useState([]);
  const [collections, setCollections] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    
    const savedProducts = localStorage.getItem('darcAdminProducts');
    const savedLines = localStorage.getItem('darcAdminLines');
    const savedCollections = localStorage.getItem('darcAdminCollections');
    const savedOrders = localStorage.getItem('darcAdminOrders');
    const savedCustomers = localStorage.getItem('darcAdminCustomers');

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(productsData);
      localStorage.setItem('darcAdminProducts', JSON.stringify(productsData));
    }

    if (savedLines) {
      setLines(JSON.parse(savedLines));
    } else {
      setLines(defaultLines);
      localStorage.setItem('darcAdminLines', JSON.stringify(defaultLines));
    }

    if (savedCollections) {
      setCollections(JSON.parse(savedCollections));
    } else {
      setCollections(defaultCollections);
      localStorage.setItem('darcAdminCollections', JSON.stringify(defaultCollections));
    }

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('darcAdminOrders', JSON.stringify(defaultOrders));
    }

    if (savedCustomers) {
      setCustomers(JSON.parse(savedCustomers));
    } else {
      setCustomers(defaultCustomers);
      localStorage.setItem('darcAdminCustomers', JSON.stringify(defaultCustomers));
    }

    setIsLoading(false);
  };

  // Products CRUD
  const addProduct = (product) => {
    const newProduct = { ...product, id: `p${Date.now()}` };
    const updated = [...products, newProduct];
    setProducts(updated);
    localStorage.setItem('darcAdminProducts', JSON.stringify(updated));
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    const updated = products.map(p => p.id === id ? { ...p, ...updates } : p);
    setProducts(updated);
    localStorage.setItem('darcAdminProducts', JSON.stringify(updated));
  };

  const deleteProduct = (id) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem('darcAdminProducts', JSON.stringify(updated));
  };

  // Lines CRUD
  const addLine = (line) => {
    const newLine = { ...line, id: `line-${Date.now()}` };
    const updated = [...lines, newLine];
    setLines(updated);
    localStorage.setItem('darcAdminLines', JSON.stringify(updated));
    return newLine;
  };

  const updateLine = (id, updates) => {
    const updated = lines.map(l => l.id === id ? { ...l, ...updates } : l);
    setLines(updated);
    localStorage.setItem('darcAdminLines', JSON.stringify(updated));
  };

  const deleteLine = (id) => {
    const updated = lines.filter(l => l.id !== id);
    setLines(updated);
    localStorage.setItem('darcAdminLines', JSON.stringify(updated));
  };

  // Collections CRUD
  const addCollection = (collection) => {
    const newCollection = { ...collection, id: `coll-${Date.now()}` };
    const updated = [...collections, newCollection];
    setCollections(updated);
    localStorage.setItem('darcAdminCollections', JSON.stringify(updated));
    return newCollection;
  };

  const updateCollection = (id, updates) => {
    const updated = collections.map(c => c.id === id ? { ...c, ...updates } : c);
    setCollections(updated);
    localStorage.setItem('darcAdminCollections', JSON.stringify(updated));
  };

  const deleteCollection = (id) => {
    const updated = collections.filter(c => c.id !== id);
    setCollections(updated);
    localStorage.setItem('darcAdminCollections', JSON.stringify(updated));
  };

  // Orders CRUD
  const updateOrderStatus = (id, status) => {
    const updated = orders.map(o => o.id === id ? { ...o, status } : o);
    setOrders(updated);
    localStorage.setItem('darcAdminOrders', JSON.stringify(updated));
  };

  // Customers
  const addCustomer = (customer) => {
    const newCustomer = { ...customer, id: `cust-${Date.now()}` };
    const updated = [...customers, newCustomer];
    setCustomers(updated);
    localStorage.setItem('darcAdminCustomers', JSON.stringify(updated));
    return newCustomer;
  };

  const value = {
    products,
    lines,
    collections,
    orders,
    customers,
    isLoading,
    addProduct,
    updateProduct,
    deleteProduct,
    addLine,
    updateLine,
    deleteLine,
    addCollection,
    updateCollection,
    deleteCollection,
    updateOrderStatus,
    addCustomer,
    refreshData: loadData
  };

  return (
    <AdminDataContext.Provider value={value}>
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const context = useContext(AdminDataContext);
  if (!context) {
    throw new Error('useAdminData must be used within an AdminDataProvider');
  }
  return context;
}

// Helper functions to sync with public site
// In production, replace with API calls to backend/CMS
export function getPublicProducts() {
  const saved = localStorage.getItem('darcAdminProducts');
  return saved ? JSON.parse(saved) : productsData;
}

export function getPublicCollections() {
  const saved = localStorage.getItem('darcAdminCollections');
  return saved ? JSON.parse(saved) : defaultCollections;
}

export function getPublicLines() {
  const saved = localStorage.getItem('darcAdminLines');
  return saved ? JSON.parse(saved) : defaultLines;
}