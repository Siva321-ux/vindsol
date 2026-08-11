import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  /**
   * Add a product to the cart with a user-specified quantity.
   */
  const addToCart = (product, quantity = 1) => {
    const pId = product.id || product.model;
    const qtyToAdd = Math.max(1, parseInt(quantity, 10) || 1);

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => (item.product.id || item.product.model) === pId
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qtyToAdd,
        };
        return updated;
      } else {
        return [...prev, { product, quantity: qtyToAdd }];
      }
    });
  };

  /**
   * Update quantity of a specific product in the cart.
   */
  const updateQuantity = (productId, quantity) => {
    const newQty = parseInt(quantity, 10);
    if (isNaN(newQty) || newQty <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) =>
        (item.product.id || item.product.model) === productId
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  /**
   * Remove item from cart.
   */
  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => (item.product.id || item.product.model) !== productId)
    );
  };

  /**
   * Clear entire cart.
   */
  const clearCart = () => {
    setCartItems([]);
  };

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItemsCount,
      }}
    >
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

export default CartContext;
