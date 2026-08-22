import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, quantity = 1) => {
    if (!product) return;
    const pId = product.id || product.model || product.name || `PROD-${Date.now()}`;

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => (item.id || item.model || item.name) === pId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      } else {
        const priceStr = product.price || product.priceRange || '₹1,24,500';
        const numPrice = product.numericPrice || parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10) || 124500;
        return [
          ...prev,
          {
            ...product,
            id: pId,
            product: product.name || product.product || product.model || 'VindSol Unit',
            quantity: quantity,
            numericPrice: numPrice,
            price: priceStr,
          },
        ];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => (item.id || item.model || item.name) !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCartItems(prev => {
      return prev.map(item => {
        if ((item.id || item.model || item.name) === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + ((item.numericPrice || 0) * item.quantity), 0);
  const gstTotal = Math.round(cartSubtotal * 0.18);
  const cartTotal = cartSubtotal + gstTotal;

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartSubtotal,
      gstTotal,
      cartTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
