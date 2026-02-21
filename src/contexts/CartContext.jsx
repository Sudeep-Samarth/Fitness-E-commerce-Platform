import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./auth-context";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    console.log("🔄 Loading cart from localStorage...");
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        console.log("✅ Loaded cart:", parsed);
        setCart(parsed);
      } catch (error) {
        console.error("❌ Failed to load cart:", error);
        setCart([]);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    console.log("💾 Saving cart to localStorage:", cart);
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    console.log("➕ Adding to cart:", product);
    
    setCart((prevCart) => {
      console.log("📦 Current cart:", prevCart);
      
      // Check if product already exists in cart
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        console.log("✨ Item exists, increasing quantity");
        const newCart = prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        console.log("📦 New cart:", newCart);
        return newCart;
      } else {
        console.log("🆕 New item, adding to cart");
        const newCart = [...prevCart, { ...product, quantity: 1 }];
        console.log("📦 New cart:", newCart);
        return newCart;
      }
    });
  };

  const removeFromCart = (productId) => {
    console.log("🗑️ Removing from cart:", productId);
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    console.log("🔢 Updating quantity:", productId, newQuantity);
    
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    console.log("🧹 Clearing cart");
    setCart([]);
    localStorage.removeItem("cart");
  };

  const getCartCount = () => {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    console.log("🔢 Cart count:", count);
    return count;
  };

  const getTotal = () => {
    const total = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    console.log("💰 Cart total:", total);
    return total;
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount: getCartCount(),
    total: getTotal(),
  };

  console.log("🎯 CartContext value:", value);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};