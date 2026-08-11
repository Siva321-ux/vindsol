/**
 * SavedContext
 *
 * Manages the user's saved / bookmarked products list.
 * Automatically syncs with backend API (POST/DELETE /api/users/saved/:productId)
 * and falls back to local state.
 */

import React, { createContext, useState, useContext } from 'react';
import * as api from '../services/api';

const SavedContext = createContext();

export const SavedProvider = ({ children }) => {
  const [savedList, setSavedList] = useState([]);

  const isSaved = (productId) =>
    savedList.some((item) => (item.id || item.model) === productId);

  const toggleSave = async (product, token = null) => {
    const pId = product.id || product.model;
    const currentlySaved = isSaved(pId);

    if (currentlySaved) {
      setSavedList((prev) => prev.filter((item) => (item.id || item.model) !== pId));
      if (token) {
        try {
          await api.unsaveProduct(pId, token);
        } catch (err) {
          console.warn('[SavedContext] unsaveProduct API error:', err.message);
        }
      }
    } else {
      setSavedList((prev) => [product, ...prev]);
      if (token) {
        try {
          await api.saveProduct(pId, token);
        } catch (err) {
          console.warn('[SavedContext] saveProduct API error:', err.message);
        }
      }
    }
  };

  const removeSaved = async (productId, token = null) => {
    setSavedList((prev) => prev.filter((item) => (item.id || item.model) !== productId));
    if (token) {
      try {
        await api.unsaveProduct(productId, token);
      } catch (err) {
        console.warn('[SavedContext] unsaveProduct API error:', err.message);
      }
    }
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
