/**
 * VindSol API Service
 * Thin fetch-based client for the VindSol backend (http://localhost:5000/api).
 */

import { CATEGORIES } from '../constants/appConstants';
import { VCHP_SERIES_MODELS as VCHP_MODELS } from '../utils/calculator';

// ─── Configuration ────────────────────────────────────────────────────────────

const API_BASE_URL = 'http://localhost:5000/api';
const REQUEST_TIMEOUT_MS = 6000;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Generic fetch wrapper with timeout and JSON handling.
 */
const apiFetch = async (path, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      signal: controller.signal,
      ...options,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    return response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
};

// ─── VCHP Commercial Products ─────────────────────────────────────────────────

/**
 * Fetch all VCHP commercial models from backend or fall back to VCHP_MODELS.
 */
export const getVCHPProducts = async () => {
  try {
    const data = await apiFetch('/products/vchp');
    const prods = Array.isArray(data) ? data : (data.products || []);
    if (prods && prods.length > 0) return prods;
    return VCHP_MODELS;
  } catch (error) {
    console.warn('[API] getVCHPProducts failed, returning fallback specs:', error.message);
    return VCHP_MODELS;
  }
};

/**
 * Fetch a single VCHP product by ID.
 */
export const getVCHPProductById = async (id) => {
  try {
    const data = await apiFetch(`/products/${id}`);
    if (data) return data;
    return VCHP_MODELS.find((m) => m.id === id) || null;
  } catch (error) {
    console.warn('[API] getVCHPProductById failed:', error.message);
    return VCHP_MODELS.find((m) => m.id === id) || null;
  }
};

// ─── Generic Products ────────────────────────────────────────────────────────

/**
 * Fetch all products, optionally filtered by category.
 */
export const getProducts = async (category = null) => {
  try {
    const path = category ? `/products?category=${category}` : '/products';
    const data = await apiFetch(path);
    const prods = Array.isArray(data) ? data : (data.products || []);
    if (prods && prods.length > 0) return prods;
    return category ? VCHP_MODELS.filter((p) => p.category === category) : VCHP_MODELS;
  } catch (error) {
    console.warn('[API] getProducts failed, returning fallback list:', error.message);
    return category ? VCHP_MODELS.filter((p) => p.category === category) : VCHP_MODELS;
  }
};

/**
 * Fetch a single product by ID.
 */
export const getProductById = async (id) => {
  try {
    return await apiFetch(`/products/${id}`);
  } catch (error) {
    console.warn('[API] getProductById failed:', error.message);
    return VCHP_MODELS.find((m) => m.id === id) || null;
  }
};

// ─── Categories ──────────────────────────────────────────────────────────────

export const getCategories = async () => {
  try {
    const data = await apiFetch('/categories');
    return data || CATEGORIES;
  } catch (error) {
    console.warn('[API] getCategories failed, returning fallback categories:', error.message);
    return CATEGORIES;
  }
};

// ─── Calculator Endpoints ─────────────────────────────────────────────────────

export const calculateDomestic = async (inputs) =>
  apiFetch('/calculator/domestic', { method: 'POST', body: inputs });

export const calculatePool = async (inputs) =>
  apiFetch('/calculator/swimming-pool', { method: 'POST', body: inputs });

export const calculateCommercial = async (inputs) =>
  apiFetch('/calculator/commercial', { method: 'POST', body: inputs });

export const calculateThermodynamic = async (inputs) =>
  apiFetch('/calculator/thermodynamic', { method: 'POST', body: inputs });

export const calculateCustom = async (inputs) =>
  apiFetch('/calculator/custom', { method: 'POST', body: inputs });

// ─── Auth Endpoints ───────────────────────────────────────────────────────────

export const register = async (userData) =>
  apiFetch('/users/register', { method: 'POST', body: userData });

export const login = async (credentials) =>
  apiFetch('/users/login', { method: 'POST', body: credentials });

export const getProfile = async (token) =>
  apiFetch('/users/profile', {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateProfile = async (profileData, token) =>
  apiFetch('/users/profile', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: profileData,
  });

export const saveProduct = async (productId, token) =>
  apiFetch(`/users/saved/${productId}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });

export const unsaveProduct = async (productId, token) =>
  apiFetch(`/users/saved/${productId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

// ─── Orders Endpoints ─────────────────────────────────────────────────────────

export const createOrder = async (orderData, token = null) =>
  apiFetch('/orders', {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: orderData,
  });

export const getOrders = async (token = null) =>
  apiFetch('/orders', {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

// ─── Calculation History ──────────────────────────────────────────────────────

export const getCalculationHistory = async (token) =>
  apiFetch('/calculator/history', {
    headers: { Authorization: `Bearer ${token}` },
  });

// ─── Health Check ─────────────────────────────────────────────────────────────

export const isApiReachable = async () => {
  try {
    await apiFetch('/health');
    return true;
  } catch {
    return false;
  }
};
