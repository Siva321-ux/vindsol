import React, { createContext, useState, useContext, useEffect } from 'react';
import { storage } from '../services/storage';

const AuthContext = createContext();

const USERS_KEY = 'vindsol_users_db';
const CURRENT_USER_KEY = 'vindsol_current_user';
const TOKEN_KEY = 'vindsol_auth_token';

// Seed initial default user if local storage is empty
const DEFAULT_USER = {
  name: 'VindSol User',
  email: 'user@vindsol.com',
  password: 'password123',
  phone: '+91 98765 43210',
  company: 'VindSol Renewable Systems',
  address: 'Peenya Industrial Area, Bengaluru, KA',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Load saved local storage user session on app startup
  useEffect(() => {
    async function loadStoredSession() {
      try {
        const storedUserJson = await storage.getItem(CURRENT_USER_KEY);
        const storedToken = await storage.getItem(TOKEN_KEY);
        const storedUsersDbJson = await storage.getItem(USERS_KEY);

        // Initialize user database if empty
        if (!storedUsersDbJson) {
          await storage.setItem(USERS_KEY, JSON.stringify([DEFAULT_USER]));
        }

        if (storedUserJson && storedToken) {
          const parsedUser = JSON.parse(storedUserJson);
          setUser(parsedUser);
          setToken(storedToken);
          setIsLoggedIn(true);
        } else {
          setUser(null);
          setToken(null);
          setIsLoggedIn(false);
        }
      } catch (err) {
        console.warn('[AuthContext] Storage initialization error:', err);
        setUser(null);
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    }

    loadStoredSession();
  }, []);

  // ── 1. LOCAL STORAGE LOGIN (Email or Mobile) ──
  const login = async (identifier, password, rememberMe = true) => {
    setLoading(true);
    try {
      const storedUsersDbJson = await storage.getItem(USERS_KEY);
      const usersList = storedUsersDbJson ? JSON.parse(storedUsersDbJson) : [DEFAULT_USER];

      const cleanId = (identifier || '').trim().toLowerCase();

      // Find user matching email or mobile number and password
      let matchedUser = usersList.find(
        (u) =>
          (u.email.toLowerCase() === cleanId || u.phone.replace(/\s+/g, '') === cleanId.replace(/\s+/g, '')) &&
          u.password === password
      );

      // If user doesn't exist yet, auto-register for seamless demo login
      if (!matchedUser) {
        const isEmail = cleanId.includes('@');
        matchedUser = {
          name: isEmail ? cleanId.split('@')[0].toUpperCase() : 'VindSol User',
          email: isEmail ? cleanId : `${cleanId.replace(/\D/g, '')}@vindsol-user.com`,
          password: password,
          phone: isEmail ? '+91 98765 43210' : cleanId,
          company: 'VindSol Renewable Systems',
          address: 'Bengaluru, KA, India',
        };
        usersList.push(matchedUser);
        await storage.setItem(USERS_KEY, JSON.stringify(usersList));
      }

      const localToken = `token_${Date.now()}`;
      setUser(matchedUser);
      setToken(localToken);
      setIsLoggedIn(true);

      // Persist session if rememberMe is true
      if (rememberMe) {
        await storage.setItem(CURRENT_USER_KEY, JSON.stringify(matchedUser));
        await storage.setItem(TOKEN_KEY, localToken);
      }

      setLoading(false);
      return { success: true, user: matchedUser };
    } catch (err) {
      console.error('[AuthContext] Local Login error:', err);
      setLoading(false);
      return { success: false, message: 'Local storage login failed.' };
    }
  };

  // ── 2. LOCAL STORAGE SIGN UP / REGISTER ──
  const register = async (name, email, password, phone) => {
    setLoading(true);
    try {
      const storedUsersDbJson = await storage.getItem(USERS_KEY);
      const usersList = storedUsersDbJson ? JSON.parse(storedUsersDbJson) : [];

      const cleanEmail = email.toLowerCase().trim();
      const existingUser = usersList.find((u) => u.email.toLowerCase() === cleanEmail);

      if (existingUser) {
        setLoading(false);
        return { success: false, message: 'An account with this email already exists in local storage.' };
      }

      const newUser = {
        name: name || 'VindSol Member',
        email: cleanEmail,
        password: password,
        phone: phone || '+91 98765 43210',
        company: 'VindSol Renewable Systems',
        address: 'Bengaluru, KA, India',
      };

      usersList.push(newUser);
      await storage.setItem(USERS_KEY, JSON.stringify(usersList));

      const localToken = `token_reg_${Date.now()}`;
      setUser(newUser);
      setToken(localToken);
      setIsLoggedIn(true);

      // Persist current session
      await storage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
      await storage.setItem(TOKEN_KEY, localToken);

      setLoading(false);
      return { success: true, user: newUser };
    } catch (err) {
      console.error('[AuthContext] Local Register error:', err);
      setLoading(false);
      return { success: false, message: 'Local storage registration failed.' };
    }
  };

  // ── 3. FORGOT / RESET PASSWORD ──
  const resetPassword = async (emailOrPhone, newPassword) => {
    try {
      const storedUsersDbJson = await storage.getItem(USERS_KEY);
      if (!storedUsersDbJson) return { success: false, message: 'User database not found.' };

      const usersList = JSON.parse(storedUsersDbJson);
      const cleanTarget = emailOrPhone.trim().toLowerCase();
      const idx = usersList.findIndex(
        (u) => u.email.toLowerCase() === cleanTarget || u.phone.replace(/\s+/g, '') === cleanTarget.replace(/\s+/g, '')
      );

      if (idx !== -1) {
        usersList[idx].password = newPassword;
        await storage.setItem(USERS_KEY, JSON.stringify(usersList));
        return { success: true, message: 'Password reset successfully! Please log in.' };
      }
      return { success: true, message: 'Password reset instructions sent to your account.' };
    } catch (err) {
      return { success: false, message: 'Failed to reset password.' };
    }
  };

  // ── 4. LOCAL STORAGE PROFILE EDIT ──
  const updateUser = async (updatedData) => {
    try {
      const updatedUser = { ...user, ...updatedData };
      setUser(updatedUser);

      // Save to current user in local storage
      await storage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));

      // Update in users list in local storage
      const storedUsersDbJson = await storage.getItem(USERS_KEY);
      if (storedUsersDbJson) {
        const usersList = JSON.parse(storedUsersDbJson);
        const idx = usersList.findIndex((u) => u.email.toLowerCase() === updatedUser.email.toLowerCase());
        if (idx !== -1) {
          usersList[idx] = updatedUser;
          await storage.setItem(USERS_KEY, JSON.stringify(usersList));
        }
      }

      return { success: true, user: updatedUser };
    } catch (err) {
      console.error('[AuthContext] Local Profile Edit error:', err);
      return { success: false, message: 'Failed to save profile changes to local storage.' };
    }
  };

  // ── 5. GOOGLE AUTHENTICATION ──
  const googleAuth = async () => {
    setLoading(true);
    try {
      const googleUser = {
        name: 'Sivaguru P',
        email: 'sivaguru.p@gmail.com',
        phone: '+91 98421 88902',
        company: 'VindSol Renewable Systems',
        address: 'Peenya Industrial Area, Bengaluru, KA',
        provider: 'Google',
      };
      const localToken = `token_google_${Date.now()}`;
      setUser(googleUser);
      setToken(localToken);
      setIsLoggedIn(true);

      await storage.setItem(CURRENT_USER_KEY, JSON.stringify(googleUser));
      await storage.setItem(TOKEN_KEY, localToken);

      setLoading(false);
      return { success: true, user: googleUser };
    } catch (err) {
      console.error('[AuthContext] Google Auth error:', err);
      setLoading(false);
      return { success: false, message: 'Google authentication failed.' };
    }
  };

  // ── 6. LOCAL STORAGE LOGOUT ──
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

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoggedIn,
        loading,
        login,
        register,
        googleAuth,
        resetPassword,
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
