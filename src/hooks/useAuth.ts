import { useState, useEffect } from 'react';
import { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('tournament_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, password: string, role: User['role']) => {
    // Mock login logic
    const mockUser: User = {
      id: `user_${Date.now()}`,
      name: email.split('@')[0],
      email,
      role,
      verified: Math.random() > 0.3, // 70% chance of being verified
    };
    
    setUser(mockUser);
    localStorage.setItem('tournament_user', JSON.stringify(mockUser));
    return Promise.resolve(mockUser);
  };

  const register = (name: string, email: string, role: User['role']) => {
    const mockUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      role,
      verified: false, // New users start unverified
    };
    
    setUser(mockUser);
    localStorage.setItem('tournament_user', JSON.stringify(mockUser));
    return Promise.resolve(mockUser);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tournament_user');
  };

  return { user, loading, login, register, logout };
};