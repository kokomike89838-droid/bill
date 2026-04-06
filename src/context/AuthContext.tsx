
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { mockDb } from '../lib/mockDb';
import { User, ShippingAddress } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; shippingAddress?: ShippingAddress }) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedUser = localStorage.getItem('app_current_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setIsLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    // In a real app, we would verify the password hash.
    // For this mock, we just check if the user exists.
    const users = await mockDb.getUsers();
    const foundUser = users.find((u) => u.email === email);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('app_current_user', JSON.stringify(foundUser));
    } else {
      throw new Error('Invalid email or password');
    }
  };

  const register = async (email: string, password: string, name: string) => {
    const users = await mockDb.getUsers();
    if (users.some((u) => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role: 'user',
    };

    await mockDb.createUser(newUser);
    setUser(newUser);
    localStorage.setItem('app_current_user', JSON.stringify(newUser));
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('app_current_user');
  };

  const updateProfile = async (data: { name?: string; shippingAddress?: ShippingAddress }) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...data };
    await mockDb.updateUser(user.id, data);
    setUser(updatedUser);
    localStorage.setItem('app_current_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
