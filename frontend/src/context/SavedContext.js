import React, { createContext, useState, useContext } from 'react';
import { PRODUCTS, VCHP_MODELS } from '../data/mockData';

const SavedContext = createContext();

// Default initial saved products
const INITIAL_SAVED = [PRODUCTS[0], PRODUCTS[1]];

export const SavedProvider = ({ children }) => {
  const [savedList, setSavedList] = useState(INITIAL_SAVED);

  const isSaved = (productId) => {
    return savedList.some(item => (item.id || item.model) === productId);
  };

  const toggleSave = (product) => {
    const pId = product.id || product.model;
    if (isSaved(pId)) {
      setSavedList(prev => prev.filter(item => (item.id || item.model) !== pId));
    } else {
      setSavedList(prev => [product, ...prev]);
    }
  };

  const removeSaved = (productId) => {
    setSavedList(prev => prev.filter(item => (item.id || item.model) !== productId));
  };

  return (
    <SavedContext.Provider value={{ savedList, isSaved, toggleSave, removeSaved }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => {
  const context = useContext(SavedContext);
  if (!context) {
    throw new Error('useSaved must be used within a SavedProvider');
  }
  return context;
};

export default SavedContext;
