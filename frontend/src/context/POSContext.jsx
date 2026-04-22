import React, { useState, useContext, createContext } from 'react';

const POSContext = createContext();

export const POSProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedTable, setSelectedTable] = useState(null);

  const addToCart = (product, quantity, variant = null) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) =>
          item.product.id === product.id && item.variant?.id === variant?.id
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item === existingItem
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prevCart, { product, quantity, variant }];
    });
  };

  const removeFromCart = (productId, variantId = null) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(item.product.id === productId && item.variant?.id === variantId)
      )
    );
  };

  const updateCartQuantity = (productId, quantity, variantId = null) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.variant?.id === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setSelectedCustomer(null);
    setSelectedTable(null);
  };

  const calculateCartTotals = () => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.product.sellingPrice * item.quantity,
      0
    );

    return {
      subtotal,
      itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    };
  };

  const value = {
    cart,
    currentUser,
    setCurrentUser,
    selectedCustomer,
    setSelectedCustomer,
    selectedTable,
    setSelectedTable,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    calculateCartTotals,
  };

  return <POSContext.Provider value={value}>{children}</POSContext.Provider>;
};

export const usePOS = () => {
  const context = useContext(POSContext);
  if (!context) {
    throw new Error('usePOS must be used within POSProvider');
  }
  return context;
};
