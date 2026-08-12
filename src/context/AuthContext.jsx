import { createContext, useContext, useEffect, useState } from 'react';
import { getInitialDonors } from '../data/mockData';

const AuthContext = createContext();

const STORAGE_KEY = 'rokto_bondhu_users';
const AUTH_KEY = 'rokto_bondhu_auth';

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUsers = localStorage.getItem(STORAGE_KEY);
    const storedAuth = localStorage.getItem(AUTH_KEY);

    if (!storedUsers) {
      const initial = getInitialDonors();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      setUsers(initial);
    } else {
      setUsers(JSON.parse(storedUsers));
    }

    if (storedAuth) {
      const parsed = JSON.parse(storedAuth);
      const userExists = parsed && (!storedUsers || JSON.parse(storedUsers).some(u => u.id === parsed.id));
      if (userExists) {
        setCurrentUser(parsed);
      } else {
        localStorage.removeItem(AUTH_KEY);
      }
    }

    setLoading(false);
  }, []);

  const persistUsers = (newUsers) => {
    setUsers(newUsers);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUsers));
    if (currentUser) {
      const updated = newUsers.find(u => u.id === currentUser.id);
      if (updated) {
        setCurrentUser(updated);
        localStorage.setItem(AUTH_KEY, JSON.stringify(updated));
      }
    }
  };

  const register = (userData) => {
    const exists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (exists) {
      return { success: false, error: 'এই ইমেইল দিয়ে ইতিমধ্যে অ্যাকাউন্ট রয়েছে' };
    }

    const newUser = {
      id: Date.now(),
      ...userData,
      role: 'donor',
      available: true,
      created_at: new Date().toISOString()
    };

    const newUsers = [...users, newUser];
    persistUsers(newUsers);
    setCurrentUser(newUser);
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));

    return { success: true, user: newUser };
  };

  const login = (email, password) => {
    const user = users.find(u =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      return { success: true, user };
    }
    return { success: false, error: 'ইমেইল বা পাসওয়ার্ড ভুল' };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  const updateProfile = (userId, updates) => {
    const newUsers = users.map(u =>
      u.id === userId ? { ...u, ...updates } : u
    );
    persistUsers(newUsers);
    return { success: true };
  };

  const deleteUser = (userId) => {
    const newUsers = users.filter(u => u.id !== userId);
    persistUsers(newUsers);
    if (currentUser && currentUser.id === userId) {
      logout();
    }
    return { success: true };
  };

  const getDonors = () => users.filter(u => u.role === 'donor');

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        loading,
        register,
        login,
        logout,
        updateProfile,
        deleteUser,
        getDonors
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
