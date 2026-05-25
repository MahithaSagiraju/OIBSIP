import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.forgotPassword({ email });
      setSent(true);
      toast.success('Reset link sent! Check your email.');
    } catch { } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">{sent ? 'Check Your Email' : 'Forgot Password?'}</h1>
          <p className="text-gray-400 mt-2">{sent ? 'We have sent a password reset link to your email.' : 'Enter your email and we will send you a reset link.'}</p>
        </div>
        {!sent ? (
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
            <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input-field pl-11" placeholder="you@example.com" /></div>
            <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? 'Sending...' : 'Send Reset Link'}</button>
            <Link to="/login" className="flex items-center justify-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"><ArrowLeft className="w-4 h-4" /> Back to Login</Link>
          </form>
        ) : (
          <div className="glass-card p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4"><Mail className="w-8 h-8 text-green-500" /></div>
            <p className="text-gray-400 mb-6">Please check your inbox and follow the instructions to reset your password.</p>
            <Link to="/login" className="btn-primary inline-block">Back to Login</Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}
