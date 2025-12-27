
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AssignmentProgress } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  signup: (username: string, email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  getUserProgress: () => Record<string, AssignmentProgress>;
  updateProgress: (assignmentId: string, query: string, completed: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'cipher_users_db';
const SESSION_KEY = 'cipher_user';

const initDB = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    const defaultUsers = [
      { id: '1', username: 'Ashutosh', email: 'ashutosh@gmail.com', password: 'password123' }
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUsers));
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    initDB();
    const active = localStorage.getItem(SESSION_KEY);
    if (active) setUser(JSON.parse(active));
  }, []);

  const login = async (email: string, pass: string) => {
    const db = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const normalizedEmail = email.toLowerCase().trim();
    
    const match = db.find((u: any) => u.email.toLowerCase().trim() === normalizedEmail && u.password === pass);
    
    if (match) {
      const u = { id: match.id, email: match.email, username: match.username };
      setUser(u);
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      return true;
    }
    return false;
  };

  const signup = async (username: string, email: string, pass: string) => {
    const db = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const normalizedEmail = email.toLowerCase().trim();
    
    if (db.find((u: any) => u.email.toLowerCase().trim() === normalizedEmail)) return false;
    
    const newUser = { id: Date.now().toString(), username, email: normalizedEmail, password: pass };
    db.push(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    
    // Auto-login after signup
    return login(normalizedEmail, pass);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const getUserProgress = () => {
    if (!user) return {};
    return JSON.parse(localStorage.getItem(`progress_${user.id}`) || '{}');
  };

  const updateProgress = (assignmentId: string, query: string, completed: boolean) => {
    if (!user) return;
    const progress = getUserProgress();
    const current = progress[assignmentId] || { assignmentId, attemptCount: 0, isCompleted: false };
    
    progress[assignmentId] = {
      ...current,
      lastQuery: query,
      isCompleted: completed || current.isCompleted,
      attemptCount: current.attemptCount + 1
    };
    
    localStorage.setItem(`progress_${user.id}`, JSON.stringify(progress));
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, getUserProgress, updateProgress }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be wrapped in AuthProvider');
  return ctx;
};
