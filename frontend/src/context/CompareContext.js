import React, { createContext, useState, useContext } from 'react';
import { PRODUCTS } from '../data/mockData';

const CompareContext = createContext();

// Default pair to compare if none selected
const DEFAULT_COMPARE = [
  PRODUCTS.find(p => (p.model || '').includes('VCHP-35') || (p.id || '').includes('35')) || PRODUCTS[6] || PRODUCTS[0],
  PRODUCTS.find(p => (p.model || '').includes('VCHP-50') || (p.id || '').includes('50')) || PRODUCTS[7] || PRODUCTS[1],
];

export const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState([]);

  const isComparing = (productId) => {
    return compareList.some(item => (item.id || item.model) === productId);
  };

  const toggleCompare = (product) => {
    if (!product) return;
    const pId = product.id || product.model;
    if (isComparing(pId)) {
      setCompareList(prev => prev.filter(item => (item.id || item.model) !== pId));
    } else {
      if (compareList.length >= 4) {
        // Limit to max 4 items for compare
        setCompareList(prev => [...prev.slice(1), product]);
      } else {
        setCompareList(prev => [...prev, product]);
      }
    }
  };

  const removeCompare = (productId) => {
    setCompareList(prev => prev.filter(item => (item.id || item.model) !== productId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const setCompareProducts = (productsArray) => {
    if (Array.isArray(productsArray) && productsArray.length > 0) {
      setCompareList(productsArray);
    }
  };

  // Active items for the matrix (if user hasn't selected 2 items manually, fallback to default pair)
  const activeCompareItems = compareList.length >= 2 ? compareList : (compareList.length === 1 ? [...compareList, DEFAULT_COMPARE[1]] : DEFAULT_COMPARE);

  return (
    <CompareContext.Provider
      value={{
        compareList,
        activeCompareItems,
        isComparing,
        toggleCompare,
        removeCompare,
        clearCompare,
        setCompareProducts,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};

export default CompareContext;
