/**
 * VindSol API Service
 *
 * A thin fetch-based API client for the VindSol backend.
 * Falls back to mock data if the backend is unreachable (useful during dev
 * when running the frontend without the backend).
 *
 * Base URL is configured via the API_BASE_URL constant below.
 * Change this to your deployed backend URL for production.
 */

import {
  PRODUCTS,
  CATEGORIES,
} from '../data/mockData';

// ─── Configuration ────────────────────────────────────────────────────────────

const API_BASE_URL = 'http://localhost:5000/api';

// Timeout in milliseconds before falling back to mock data
const REQUEST_TIMEOUT_MS = 5000;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Generic fetch wrapper with timeout and JSON handling.
 * Throws on non-2xx responses.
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

// ─── Products ────────────────────────────────────────────────────────────────

/**
 * Fetch all products, optionally filtered by category.
 * Falls back to local mockData if the API is unreachable.
 *
 * @param {string|null} category - e.g. 'domestic', 'commercial', 'swimming-pool'
 * @returns {Promise<Array>}
 */
export const getProducts = async (category = null) => {
  try {
    const path = category ? `/products?category=${category}` : '/products';
    const data = await apiFetch(path);
    return data;
  } catch (error) {
    console.warn('[API] getProducts failed, using mock data:', error.message);
    if (category) {
      return PRODUCTS.filter((p) => p.category === category);
    }
    return PRODUCTS;
  }
};

/**
 * Fetch a single product by ID.
 * Falls back to local mockData if the API is unreachable.
 *
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export const getProductById = async (id) => {
  try {
    return await apiFetch(`/products/${id}`);
  } catch (error) {
    console.warn('[API] getProductById failed, using mock data:', error.message);
    return PRODUCTS.find((p) => p.id === id) || null;
  }
};

// ─── Categories ──────────────────────────────────────────────────────────────

/**
 * Fetch product categories.
 * Falls back to local mockData if the API is unreachable.
 *
 * @returns {Promise<Array>}
 */
export const getCategories = async () => {
  try {
    return await apiFetch('/categories');
  } catch (error) {
    console.warn('[API] getCategories failed, using mock data:', error.message);
    return CATEGORIES;
  }
};

// ─── Calculator ───────────────────────────────────────────────────────────────

/**
 * Calculate domestic hot water heat pump requirements.
 *
 * @param {{ waterVolume: number, currentTemp: number, targetTemp: number, heatingTime: number }} inputs
 * @returns {Promise<{ requiredCapacity: number, unit: string, recommendedProducts: Array }>}
 */
export const calculateDomestic = async (inputs) => {
  return apiFetch('/calculator/domestic', {
    method: 'POST',
    body: inputs,
  });
};

/**
 * Calculate swimming pool heating requirements.
 *
 * @param {{ poolType: string, poolLength?: number, poolWidth?: number, poolDepth?: number, poolVolume?: number }} inputs
 * @returns {Promise<{ requiredCapacity: number, unit: string, recommendedProducts: Array }>}
 */
export const calculatePool = async (inputs) => {
  return apiFetch('/calculator/swimming-pool', {
    method: 'POST',
    body: inputs,
  });
};

/**
 * Calculate commercial hot water heat pump requirements.
 *
 * @param {{ appType: string, numUsers: number, dailyRequirement: number, tankCapacity: number, currentTemp: number, requiredTemp: number, heatingTime: number, powerSupply: string }} inputs
 * @returns {Promise<{ requiredCapacity: number, unit: string, recommendedProducts: Array }>}
 */
export const calculateCommercial = async (inputs) => {
  return apiFetch('/calculator/commercial', {
    method: 'POST',
    body: inputs,
  });
};

/**
 * Calculate thermodynamic solar heat pump requirements.
 *
 * @param {{ tankCapacity: number, dailyUsage: number, currentTemp: number, requiredTemp: number, roofArea: number, location: string, powerSupply: string }} inputs
 * @returns {Promise<{ requiredCapacity: number, unit: string, recommendedProducts: Array }>}
 */
export const calculateThermodynamic = async (inputs) => {
  return apiFetch('/calculator/thermodynamic', {
    method: 'POST',
    body: inputs,
  });
};

/**
 * Find matching products for a custom capacity requirement.
 *
 * @param {{ capacity: number, powerSupply: string, category: string }} inputs
 * @returns {Promise<{ requiredCapacity: number, unit: string, recommendedProducts: Array }>}
 */
export const calculateCustom = async (inputs) => {
  return apiFetch('/calculator/custom', {
    method: 'POST',
    body: inputs,
  });
};

// ─── Auth ─────────────────────────────────────────────────────────────────────

/**
 * Register a new user.
 *
 * @param {{ name: string, email: string, password: string, phone?: string }} userData
 * @returns {Promise<{ token: string, user: Object }>}
 */
export const register = async (userData) => {
  return apiFetch('/users/register', {
    method: 'POST',
    body: userData,
  });
};

/**
 * Log in an existing user.
 *
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<{ token: string, user: Object }>}
 */
export const login = async (credentials) => {
  return apiFetch('/users/login', {
    method: 'POST',
    body: credentials,
  });
};

/**
 * Fetch the current user's profile (requires auth token).
 *
 * @param {string} token - JWT bearer token
 * @returns {Promise<Object>}
 */
export const getProfile = async (token) => {
  return apiFetch('/users/profile', {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Update user profile (name, phone, company, address, avatar).
 * Falls back gracefully if backend is unreachable.
 *
 * @param {Object} profileData
 * @param {string} token
 * @returns {Promise<Object>}
 */
export const updateProfile = async (profileData, token = null) => {
  try {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    return await apiFetch('/users/profile', {
      method: 'PUT',
      headers,
      body: profileData,
    });
  } catch (error) {
    console.warn('[API] updateProfile failed or offline, returning updated mock state:', error.message);
    return {
      success: true,
      user: {
        name: profileData.name || 'John Doe',
        email: profileData.email || 'john@example.com',
        phone: profileData.phone || '+91 98765 43210',
        company: profileData.company || 'VindSol Renewable Systems',
        address: profileData.address || 'Bengaluru, Karnataka, India',
        avatar: profileData.avatar || null,
      },
    };
  }
};

/**
 * Save a product to the user's saved list (requires auth token).
 *
 * @param {string} productId
 * @param {string} token
 * @returns {Promise<Object>}
 */
export const saveProduct = async (productId, token) => {
  return apiFetch(`/users/saved/${productId}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Remove a product from the user's saved list (requires auth token).
 *
 * @param {string} productId
 * @param {string} token
 * @returns {Promise<Object>}
 */
export const unsaveProduct = async (productId, token) => {
  return apiFetch(`/users/saved/${productId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
};

// ─── Health Check ─────────────────────────────────────────────────────────────

/**
 * Check if the backend API is reachable.
 *
 * @returns {Promise<boolean>}
 */
export const isApiReachable = async () => {
  try {
    await apiFetch('/health');
    return true;
  } catch {
    return false;
  }
};
