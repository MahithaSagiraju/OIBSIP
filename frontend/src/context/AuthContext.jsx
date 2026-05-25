import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const { data } = await authAPI.getMe();
        setUser(data.user);
      } catch {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadUser(); }, [loadUser]);

  const register = async (formData) => {
    const { data } = await authAPI.register(formData);
    localStorage.setItem('token', data.token);
    setUser(data.user);
    return data;
  };

  const login = async (formData) => {
    const { data } = await authAPI.login(formData);
    localStorage.setItem('token', data.token);
    setUser(data.user);
    toast.success(`Welcome back, ${data.user.name}!`);
    return data;
  };

  const loginAdmin = async (formData) => {
    const { data } = await authAPI.loginAdmin(formData);
    localStorage.setItem('adminToken', data.token);
    setAdmin(data.admin);
    toast.success('Welcome Admin!');
    return data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const logoutAdmin = () => {
    localStorage.removeItem('adminToken');
    setAdmin(null);
  };

  const updateProfile = async (formData) => {
    const { data } = await authAPI.updateProfile(formData);
    setUser(data.user);
    toast.success('Profile updated');
    return data;
  };

  return (
    <AuthContext.Provider value={{
      user, admin, loading, register, login, loginAdmin, logout, logoutAdmin, updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
