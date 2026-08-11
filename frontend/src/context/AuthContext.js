/**
 * AuthContext
 *
 * Provides authentication state for the entire app.
 *
 * Priority:
 *   1. Backend API (MongoDB Atlas + JWT)
 *   2. Local storage fallback (when backend is unreachable)
 *
 * On startup the stored JWT is validated against GET /api/users/profile.
 * If the backend is down the last saved session is used as-is.
 */

import React, { createContext, useState, useContext, useEffect } from 'react';
import { storage } from '../services/storage';
import * as api from '../services/api';

const AuthContext = createContext();

const CURRENT_USER_KEY = 'vindsol_current_user';
const TOKEN_KEY        = 'vindsol_auth_token';

// ─── Local fallback user database (used only when backend is unreachable) ────

const LOCAL_USERS_KEY = 'vindsol_users_db';

const DEFAULT_DEMO_USER = {
  name:    'Demo User',
  email:   'demo@vindsol.com',
  password: 'demo1234',
  phone:   '+91 98765 43210',
  company: 'VindSol Renewable Systems',
  address: 'Peenya Industrial Area, Bengaluru, KA',
};

// ─── Provider ─────────────────────────────────────────────────────────────────

export const AuthProvider = ({ children }) => {
  const [user,      setUser]      = useState(null);
  const [token,     setToken]     = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ── On startup: restore session ──────────────────────────────────────────

  useEffect(() => {
    async function loadStoredSession() {
      try {
        const storedToken    = await storage.getItem(TOKEN_KEY);
        const storedUserJson = await storage.getItem(CURRENT_USER_KEY);

        if (storedToken && storedUserJson) {
          const parsedUser = JSON.parse(storedUserJson);

          // Try to refresh from backend — validates the token & gets fresh data
          try {
            const freshUser = await api.getProfile(storedToken);
            setUser(freshUser);
            await storage.setItem(CURRENT_USER_KEY, JSON.stringify(freshUser));
          } catch {
            // Backend unreachable — use cached user
            setUser(parsedUser);
          }

          setToken(storedToken);
          setIsLoggedIn(true);
        }
        // If no stored session → stay logged out (show Login screen)
      } catch (err) {
        console.warn('[AuthContext] Session restore error:', err);
      } finally {
        setLoading(false);
      }
    }

    loadStoredSession();
  }, []);

  // ── 1. LOGIN ─────────────────────────────────────────────────────────────

  const login = async (email, password) => {
    setLoading(true);
    try {
      // ── Try backend first ──
      try {
        const { token: jwtToken, user: backendUser } = await api.login({ email, password });

        setUser(backendUser);
        setToken(jwtToken);
        setIsLoggedIn(true);

        await storage.setItem(TOKEN_KEY, jwtToken);
        await storage.setItem(CURRENT_USER_KEY, JSON.stringify(backendUser));

        setLoading(false);
        return { success: true, user: backendUser };
      } catch (apiErr) {
        console.warn('[AuthContext] Backend login failed, trying local fallback:', apiErr.message);
      }

      // ── Local storage fallback ──
      const storedUsersJson = await storage.getItem(LOCAL_USERS_KEY);
      const usersList = storedUsersJson
        ? JSON.parse(storedUsersJson)
        : [DEFAULT_DEMO_USER];

      const matchedUser = usersList.find(
        (u) => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
      );

      if (!matchedUser) {
        setLoading(false);
        return { success: false, message: 'Invalid email or password.' };
      }

      const localToken = `local_${Date.now()}`;
      setUser(matchedUser);
      setToken(localToken);
      setIsLoggedIn(true);

      await storage.setItem(TOKEN_KEY, localToken);
      await storage.setItem(CURRENT_USER_KEY, JSON.stringify(matchedUser));

      setLoading(false);
      return { success: true, user: matchedUser };
    } catch (err) {
      console.error('[AuthContext] Login error:', err);
      setLoading(false);
      return { success: false, message: 'Login failed. Please try again.' };
    }
  };

  // ── 2. REGISTER ──────────────────────────────────────────────────────────

  const register = async (name, email, password, phone) => {
    setLoading(true);
    try {
      // ── Try backend first ──
      try {
        const { token: jwtToken, user: backendUser } = await api.register({
          name, email, password, phone,
        });

        setUser(backendUser);
        setToken(jwtToken);
        setIsLoggedIn(true);

        await storage.setItem(TOKEN_KEY, jwtToken);
        await storage.setItem(CURRENT_USER_KEY, JSON.stringify(backendUser));

        setLoading(false);
        return { success: true, user: backendUser };
      } catch (apiErr) {
        // Surface real backend errors (duplicate email, validation) to the user
        const msg = apiErr.message || '';
        if (
          msg.includes('already exists') ||
          msg.includes('required') ||
          msg.includes('409') ||
          msg.includes('400')
        ) {
          setLoading(false);
          return { success: false, message: apiErr.message };
        }
        console.warn('[AuthContext] Backend register failed, using local fallback:', apiErr.message);
      }

      // ── Local storage fallback ──
      const storedUsersJson = await storage.getItem(LOCAL_USERS_KEY);
      const usersList = storedUsersJson ? JSON.parse(storedUsersJson) : [];

      const cleanEmail = email.toLowerCase().trim();
      if (usersList.find((u) => u.email.toLowerCase() === cleanEmail)) {
        setLoading(false);
        return { success: false, message: 'An account with this email already exists.' };
      }

      const newUser = {
        name: name || 'VindSol Member',
        email: cleanEmail,
        password,
        phone: phone || '',
        company: '',
        address: '',
      };

      usersList.push(newUser);
      await storage.setItem(LOCAL_USERS_KEY, JSON.stringify(usersList));

      const localToken = `local_reg_${Date.now()}`;
      setUser(newUser);
      setToken(localToken);
      setIsLoggedIn(true);

      await storage.setItem(TOKEN_KEY, localToken);
      await storage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

      setLoading(false);
      return { success: true, user: newUser };
    } catch (err) {
      console.error('[AuthContext] Register error:', err);
      setLoading(false);
      return { success: false, message: 'Registration failed. Please try again.' };
    }
  };

  // ── 3. UPDATE PROFILE ────────────────────────────────────────────────────

  const updateUser = async (updatedData) => {
    try {
      let updatedUser = { ...user, ...updatedData };

      // Try backend if we have a real JWT (not a local_ token)
      if (token && !token.startsWith('local_')) {
        try {
          const fresh = await api.updateProfile(updatedData, token);
          updatedUser = { ...updatedUser, ...fresh };
        } catch (apiErr) {
          console.warn('[AuthContext] Backend updateProfile failed, saving locally:', apiErr.message);
        }
      }

      setUser(updatedUser);
      await storage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));

      // Keep local users db in sync too
      const storedUsersJson = await storage.getItem(LOCAL_USERS_KEY);
      if (storedUsersJson) {
        const usersList = JSON.parse(storedUsersJson);
        const idx = usersList.findIndex(
          (u) => u.email.toLowerCase() === updatedUser.email.toLowerCase()
        );
        if (idx !== -1) {
          usersList[idx] = updatedUser;
          await storage.setItem(LOCAL_USERS_KEY, JSON.stringify(usersList));
        }
      }

      return { success: true, user: updatedUser };
    } catch (err) {
      console.error('[AuthContext] updateUser error:', err);
      return { success: false, message: 'Failed to save profile changes.' };
    }
  };

  // ── 4. LOGOUT ────────────────────────────────────────────────────────────

  const logout = async () => {
    try {
      setUser(null);
      setToken(null);
      setIsLoggedIn(false);
      await storage.removeItem(CURRENT_USER_KEY);
      await storage.removeItem(TOKEN_KEY);
    } catch (err) {
      console.error('[AuthContext] Logout error:', err);
    }
  };

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoggedIn,
        loading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
