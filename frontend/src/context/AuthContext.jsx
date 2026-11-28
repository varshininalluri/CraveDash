import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi, checkBackendHealth } from '../api/endpoints';
import { DEMO_USERS } from '../data/mockFallbackData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('cravedash_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const [backendStatus, setBackendStatus] = useState({
    isOnline: false,
    statusText: 'Checking Backend Gateway...'
  });

  // Verify backend connectivity on mount
  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 20000); // Check every 20s
    return () => clearInterval(interval);
  }, []);

  const checkHealth = async () => {
    const status = await checkBackendHealth();
    setBackendStatus(status);
  };

  const login = async (username, password) => {
    const result = await authApi.login({ username, password });
    if (result.success) {
      const userData = {
        username: result.data.username || username,
        role: result.data.role || 'ROLE_CUSTOMER',
        name: result.data.name || username,
        email: result.data.email || `${username}@cravedash.com`,
        restaurantId: result.data.restaurantId || (result.data.role === 'ROLE_RESTAURANT' ? 1 : null),
        token: result.data.token,
        address: result.data.address || 'Flat 301, Sunshine Heights, Indiranagar, Bengaluru'
      };

      setUser(userData);
      localStorage.setItem('cravedash_user', JSON.stringify(userData));
      localStorage.setItem('cravedash_token', result.data.token);
      return { success: true };
    }
    return { success: false, error: result.error };
  };

  const loginAsDemo = async (type = 'customer') => {
    const creds = type === 'restaurant' ? DEMO_USERS.restaurant : DEMO_USERS.customer;
    return await login(creds.username, creds.password);
  };

  const register = async (userData) => {
    const res = await authApi.register(userData);
    if (res.success) {
      // Auto login after registration
      return await login(userData.username, userData.password);
    }
    return res;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cravedash_user');
    localStorage.removeItem('cravedash_token');
  };

  const isRestaurant = user?.role === 'ROLE_RESTAURANT' || user?.role === 'RESTAURANT';

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isRestaurant,
        login,
        loginAsDemo,
        register,
        logout,
        backendStatus,
        refreshBackendStatus: checkHealth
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
