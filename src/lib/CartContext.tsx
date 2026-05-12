import React, { createContext, useContext, useState, useEffect } from "react";

interface CartItem {
  id: string;
  name: string;
  brand: string;
  collection: string;
  price_ngn: number;
  price_usd: number;
  image_url: string;
  colors: string[];
  selectedColor: string | null;
  quantity: number;
}

interface WishlistItem {
  id: string;
  name: string;
  brand: string;
  collection: string;
  price_ngn: number;
  price_usd: number;
  image_url: string;
  colors: string[];
  addedAt: number;
}

interface CartContextType {
  cartItems: CartItem[];
  wishlistItems: WishlistItem[];
  cartCount: number;
  subtotal: number;
  cartBrands: string[];
  addToCart: (product: any, quantity?: number, selectedColor?: string | null) => void;
  removeFromCart: (itemId: string, selectedColor?: string | null) => void;
  updateQuantity: (itemId: string, selectedColor: string | null, newQuantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string, selectedColor?: string | null) => boolean;
  addToWishlist: (product: any) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveToCart: (wishlistItem: WishlistItem) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("darcCart");
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        setCartItems(parsed);
        setCartCount(parsed.reduce((sum, item) => sum + item.quantity, 0));
      } catch (e) {
        console.error("Failed to parse cart:", e);
      }
    }

    const savedWishlist = localStorage.getItem("darcWishlist");
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (e) {
        console.error("Failed to parse wishlist:", e);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("darcCart", JSON.stringify(cartItems));
    setCartCount(cartItems.reduce((sum, item) => sum + item.quantity, 0));
  }, [cartItems]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("darcWishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Check if product is already in cart
  const isInCart = (productId, selectedColor = null) => {
    return cartItems.some(
      (item) => item.id === productId && item.selectedColor === selectedColor,
    );
  };

  // Add item to cart
  const addToCart = (product, quantity = 1, selectedColor = null) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.id === product.id && item.selectedColor === selectedColor,
      );

      if (existingIndex > -1) {
        // Update quantity if item exists
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      // Add new item
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          collection: product.collection,
          price_ngn: product.price_ngn,
          price_usd: product.price_usd,
          image_url: product.image_url,
          colors: product.colors,
          selectedColor: selectedColor || product.colors?.[0] || null,
          quantity,
        },
      ];
    });
  };

  // Remove item from cart
  const removeFromCart = (itemId, selectedColor = null) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.id === itemId && item.selectedColor === selectedColor),
      ),
    );
  };

  // Update item quantity
  const updateQuantity = (itemId, selectedColor, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId, selectedColor);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId && item.selectedColor === selectedColor) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      }),
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price_ngn * item.quantity,
    0,
  );

  // Get unique brands in cart
  const cartBrands = [...new Set(cartItems.map((item) => item.brand))];

  // Wishlist functions
  const addToWishlist = (product) => {
    setWishlistItems((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev; // Already in wishlist
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          collection: product.collection,
          price_ngn: product.price_ngn,
          price_usd: product.price_usd,
          image_url: product.image_url,
          colors: product.colors,
          addedAt: Date.now(),
        },
      ];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  const moveToCart = (wishlistItem) => {
    addToCart(
      wishlistItem,
      1,
      wishlistItem.selectedColor || wishlistItem.colors?.[0] || null,
    );
    removeFromWishlist(wishlistItem.id);
  };

  const value = {
    cartItems,
    wishlistItems,
    cartCount,
    subtotal,
    cartBrands,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    moveToCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
