import React, { createContext, useContext, useState } from 'react';

const OrdersContext = createContext();

export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrder = (productData) => {
    const p = productData || {};
    const name = p.product || p.name || p.model || 'VindSol Heat Pump Unit';
    const rawPrice = p.price || (p.totalPrice ? `₹${p.totalPrice.toLocaleString('en-IN')}` : '₹1,24,500');
    const numPrice = p.numericPrice || p.totalPrice || (parseInt(String(rawPrice).replace(/[^0-9]/g, ''), 10) || 124500);

    const newOrder = {
      id: p.id || `VND-2026-${Math.floor(100 + Math.random() * 900)}`,
      product: name,
      model: p.model || name,
      type: (p.type || p.category || 'AIR SOURCE HEAT PUMP').toUpperCase(),
      date: p.date || 'Today',
      status: p.status || 'Processing',
      price: rawPrice.includes('₹') ? rawPrice : `₹${rawPrice}`,
      numericPrice: numPrice,
      capacity: p.capacity ? (String(p.capacity).includes('kW') ? p.capacity : `${p.capacity} kW`) : (p.heatingCapacityKW ? `${p.heatingCapacityKW} kW` : '15 kW'),
      category: p.category || 'Active',
      warranty: 'Warranty Active (thru 2031)',
      savings: p.savings || (p.annualSavings ? p.annualSavings : '₹28,000/yr'),
      stepIndex: p.stepIndex !== undefined ? p.stepIndex : 1,
      image: p.image || p.img || null,
      address: p.address || 'Plot 42, Peenya Industrial Area, Bengaluru, KA - 560058',
      phone: p.phone || '+91 98765 43210',
    };

    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const getOrderById = (id) => {
    if (!id) return orders[0] || null;
    const cleanId = String(id).replace('#', '').toLowerCase();
    return orders.find(o => String(o.id).toLowerCase() === cleanId) || orders[0] || null;
  };

  return (
    <OrdersContext.Provider value={{ orders, addOrder, getOrderById }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
};
