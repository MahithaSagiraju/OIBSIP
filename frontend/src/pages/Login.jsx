import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Pizza, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login, loginAdmin } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isAdmin) {
        await loginAdmin(form);
        navigate('/admin');
      } else {
        await login(form);
        navigate('/');
      }
    } catch { } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Pizza className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-bold">{isAdmin ? 'Admin Login' : 'Welcome Back'}</h1>
          <p className="text-gray-400 mt-2">{isAdmin ? 'Sign in to manage your store' : 'Sign in to continue your pizza journey'}</p>
        </div>
        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="input-field pl-11" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input type={showPw ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required className="input-field pl-11 pr-11" placeholder="••••••••" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2"><EyeOff className="w-5 h-5 text-gray-500" /></button>
            </div>
          </div>
          {!isAdmin && <Link to="/forgot-password" className="text-primary text-sm hover:underline block">Forgot password?</Link>}
          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : isAdmin ? 'Sign in as Admin' : 'Sign In'}
          </button>
          {!isAdmin && (
            <p className="text-center text-gray-400 text-sm">Don't have an account? <Link to="/register" className="text-primary hover:underline">Sign up</Link></p>
          )}
          <button type="button" onClick={() => setIsAdmin(!isAdmin)} className="w-full text-center text-gray-500 text-sm hover:text-primary transition-colors">
            {isAdmin ? 'Switch to User Login' : 'Admin Login'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
