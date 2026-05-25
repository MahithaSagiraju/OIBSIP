import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, LogOut, Menu, X, Pizza, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.5 }}>
              <Pizza className="w-8 h-8 text-primary" />
            </motion.div>
            <span className="text-xl font-bold gradient-text">Pizza Delivery</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
            <Link to="/about" className="text-gray-300 hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
            {user && (
              <Link to="/builder" className="text-gray-300 hover:text-primary transition-colors font-medium">Pizza Builder</Link>
            )}
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link to="/cart" className="relative">
                  <ShoppingCart className="w-6 h-6 text-gray-300 hover:text-white transition-colors" />
                  {itemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
                    >
                      {itemCount}
                    </motion.span>
                  )}
                </Link>
                <div className="relative">
                  <button onClick={() => setDropdown(!dropdown)} className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                    <User className="w-5 h-5" />
                    <span className="hidden sm:block">{user.name}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <AnimatePresence>
                    {dropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-48 glass-card overflow-hidden"
                      >
                        <Link to="/dashboard" className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5" onClick={() => setDropdown(false)}>Dashboard</Link>
                        <Link to="/orders" className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5" onClick={() => setDropdown(false)}>My Orders</Link>
                        <Link to="/profile" className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5" onClick={() => setDropdown(false)}>Profile</Link>
                        <hr className="border-white/10" />
                        <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-400 hover:bg-white/5 flex items-center gap-2">
                          <LogOut className="w-4 h-4" /> Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" className="btn-outline py-2 px-4 text-sm">Login</Link>
                <Link to="/register" className="btn-primary py-2 px-4 text-sm">Sign Up</Link>
              </div>
            )}
            <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-3">
              <Link to="/" className="block text-gray-300" onClick={() => setOpen(false)}>Home</Link>
              <Link to="/about" className="block text-gray-300" onClick={() => setOpen(false)}>About</Link>
              <Link to="/contact" className="block text-gray-300" onClick={() => setOpen(false)}>Contact</Link>
              {user && (
                <Link to="/builder" className="block text-gray-300" onClick={() => setOpen(false)}>Pizza Builder</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
