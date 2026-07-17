import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('learnSphereUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const user = {
      id: Date.now(),
      email,
      name: email.split('@')[0],
      avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&seed=${email}`,
      joinDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    };
    setUser(user);
    localStorage.setItem('learnSphereUser', JSON.stringify(user));
    return user;
  };

  const signup = (email, password, name) => {
    const user = {
      id: Date.now(),
      email,
      name: name || email.split('@')[0],
      avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&seed=${email}`,
      joinDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    };
    setUser(user);
    localStorage.setItem('learnSphereUser', JSON.stringify(user));
    return user;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('learnSphereUser');
    localStorage.removeItem('learnSphereProgress');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
