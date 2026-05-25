import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';
import { authAPI } from '../services/api';

export default function VerifyEmail() {
  const { token } = useParams();
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    authAPI.verifyEmail(token).then(() => setStatus('success')).catch(() => setStatus('error'));
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        {status === 'loading' && <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />}
        {status === 'success' && (
          <><CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" /><h1 className="text-3xl font-bold mb-4">Email Verified!</h1><p className="text-gray-400 mb-8">Your email has been verified successfully.</p><Link to="/dashboard" className="btn-primary">Go to Dashboard</Link></>
        )}
        {status === 'error' && (
          <><XCircle className="w-20 h-20 text-red-500 mx-auto mb-6" /><h1 className="text-3xl font-bold mb-4">Verification Failed</h1><p className="text-gray-400 mb-8">The verification link is invalid or expired.</p><Link to="/login" className="btn-primary">Back to Login</Link></>
        )}
      </motion.div>
    </div>
  );
}
