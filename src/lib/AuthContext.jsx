import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [appPublicSettings, setAppPublicSettings] = useState(null);

  useEffect(() => {
    // No auth needed, set defaults
    setIsAuthenticated(false);
    setUser(null);
    setIsLoadingAuth(false);
    setIsLoadingPublicSettings(false);
  }, []);

  const checkUserAuth = async () => {
    // No auth
    setIsAuthenticated(false);
  };

  const login = async () => {
    // No login
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const redirectToLogin = () => {
    // No redirect
  };

  const value = {
    user,
    isAuthenticated,
    isLoadingAuth,
    isLoadingPublicSettings,
    authError,
    appPublicSettings,
    checkUserAuth,
    login,
    logout,
    redirectToLogin,
  };

  return (
    <AuthContext.Provider value={value}>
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
