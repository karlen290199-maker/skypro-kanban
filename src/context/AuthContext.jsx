/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    if (!saved) return null;
    try {
      return JSON.parse(saved);
    } catch {
      return { login: saved, name: saved, token: localStorage.getItem('token') };
    }
  });

  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

useEffect(() => {
  console.log('ТЕМА ИЗМЕНИЛАСЬ:', isDarkTheme);
  if (isDarkTheme) {
    document.body.classList.add('dark-theme');
    document.body.style.backgroundColor = '#151419';
  } else {
    document.body.classList.remove('dark-theme');
    document.body.style.backgroundColor = '#F1F1F1';
  }
}, [isDarkTheme]);
  const toggleTheme = () => {
  console.log('TOGGLE THEME');
  setIsDarkTheme((prev) => !prev);
};

  const login = async (login, password) => {
    const data = await loginUser(login, password);
    const userData = { login, name: data.name || login, token: data.token };
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', data.token);
    setUser(userData);
    return userData;
  };

  const register = async (login, password, name) => {
    await registerUser(login, password, name);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuth: !!user, login, register, logout, isDarkTheme, toggleTheme }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);