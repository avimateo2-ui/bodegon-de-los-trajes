import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const saved = localStorage.getItem('bodegon_admin_auth');
    return saved ? JSON.parse(saved) : false;
  });

  const [adminUser, setAdminUser] = useState(() => {
    return localStorage.getItem('bodegon_admin_user') || 'ANAISABEL';
  });

  useEffect(() => {
    localStorage.setItem('bodegon_admin_auth', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  const login = (username, password) => {
    const cleanUser = username.trim().toUpperCase();
    if (cleanUser === 'ANAISABEL' && password === 'ANAISABEL2026') {
      setIsAuthenticated(true);
      setAdminUser('ANAISABEL');
      localStorage.setItem('bodegon_admin_user', 'ANAISABEL');
      return { success: true };
    }
    return { 
      success: false, 
      message: 'Usuario o contraseña incorrectos. Usa ANAISABEL / ANAISABEL2026' 
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('bodegon_admin_auth');
  };

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      adminUser,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
