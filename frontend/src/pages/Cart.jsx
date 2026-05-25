import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

export default function Cart() {
  const { cart, updateQuantity, removeItem, loading } = useCart();
  const { items, totalPrice } = cart;

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  if (!items?.length) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center py-24 px-4">
        <ShoppingBag className="w-24 h-24 text-gray-600 mb-6" />
        <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
        <p className="text-gray-400 mb-8">Looks like you haven't added any pizzas yet.</p>
        <Link to="/builder" className="btn-primary">Build Your Pizza</Link>
      </div>
    );
  }

  return (
    <div className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Your Cart ({items.length})</h1>
          <Link to="/builder" className="text-primary hover:underline text-sm">Continue Building</Link>
        </div>
        <div className="space-y-4 mb-8">
          {items.map((item, i) => (
            <motion.div key={item._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                <p className="text-gray-400 text-sm mt-1">
                  {[item.base, item.sauce, item.cheese].filter(Boolean).join(' • ')}
                </p>
                {(item.veggies?.length > 0 || item.meats?.length > 0) && (
                  <p className="text-gray-500 text-xs mt-1">
                    {[...(item.veggies || []), ...(item.meats || [])].join(', ')}
                  </p>
                )}
                <p className="text-primary font-bold mt-2">{formatPrice(item.price)}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-lightCard rounded-xl px-3 py-2">
                  <button onClick={() => item.quantity > 1 && updateQuantity(item._id, item.quantity - 1)} className="text-gray-400 hover:text-white transition-colors"><Minus className="w-4 h-4" /></button>
                  <span className="text-white font-semibold w-8 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="text-gray-400 hover:text-white transition-colors"><Plus className="w-4 h-4" /></button>
                </div>
                <p className="text-white font-bold w-24 text-right">{formatPrice(item.price * item.quantity)}</p>
                <button onClick={() => removeItem(item._id)} className="text-red-500 hover:text-red-400 transition-colors p-2"><Trash2 className="w-5 h-5" /></button>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="glass-card p-8">
          <div className="flex justify-between items-center mb-2 text-gray-400"><span>Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
          <div className="flex justify-between items-center mb-2 text-gray-400"><span>Delivery</span><span className="text-green-500">Free</span></div>
          <div className="border-t border-white/10 my-4 pt-4 flex justify-between items-center text-2xl font-bold"><span>Total</span><span className="text-primary">{formatPrice(totalPrice)}</span></div>
          <Link to="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 mt-6"><ShoppingBag className="w-5 h-5" /> Proceed to Checkout</Link>
        </div>
        <Link to="/builder" className="flex items-center justify-center gap-2 text-gray-400 hover:text-white mt-6 transition-colors"><ArrowLeft className="w-4 h-4" /> Add More Items</Link>
      </div>
    </div>
  );
}
