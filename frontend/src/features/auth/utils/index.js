import { createContext, use } from 'react';

export const AuthContext = createContext(null);

export function useAuth() {
  const context = use(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}

export const DEMO_PASSWORD = 'password123';

export const DEMO_ACCOUNTS = [
  { email: 'admin@demo.local', role: 'admin' },
  { email: 'warehouse@demo.local', role: 'warehouse' },
  { email: 'purchasing@demo.local', role: 'purchasing' },
  { email: 'tech@demo.local', role: 'technologist' },
  { email: 'accountant@demo.local', role: 'accountant' },
  { email: 'analyst@demo.local', role: 'analyst' },
];
