import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, MapPin, Wallet, Smartphone, Landmark, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { paymentAPI, orderAPI } from '../services/api';
import { formatPrice } from '../utils/formatPrice';
import toast from 'react-hot-toast';

const paymentOptions = [
  { id: 'cod', label: 'Cash on Delivery', subtitle: 'Pay at the door', icon: Wallet },
  { id: 'upi', label: 'UPI / Wallet', subtitle: 'Google Pay, PhonePe, Paytm', icon: Smartphone },
  { id: 'card', label: 'Card / Netbanking', subtitle: 'Visa, Mastercard, RuPay', icon: Landmark },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const [address, setAddress] = useState(user?.address || { street: '', city: '', state: '', zip: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);

  const loadRazorpay = () => new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  useEffect(() => {
    if (!cart.items?.length) {
      navigate('/cart');
    }
  }, [cart.items, navigate]);

  const handlePayment = async () => {
    if (!address.street || !address.city || !address.state || !address.zip) {
      return toast.error('Please fill in your delivery address');
    }

    if (paymentMethod === 'cod') {
      setLoading(true);
      try {
        await orderAPI.create({
          items: cart.items,
          totalAmount: cart.totalPrice,
          deliveryAddress: address,
          paymentMethod: 'Cash on Delivery',
        });
        await clearCart();
        toast.success('Order placed successfully!');
        navigate('/orders');
      } catch {
        toast.error('Failed to place the order');
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    try {
      const isLoaded = await loadRazorpay();
      if (!isLoaded) return toast.error('Failed to load payment gateway');
      const { data } = await paymentAPI.createOrder({ amount: cart.totalPrice });
      const options = {
        key: data.key,
        amount: data.order.amount,
        currency: data.order.currency,
        name: 'Pizza Delivery',
        description: `Order of ${cart.items.length} items`,
        order_id: data.order.id,
        prefill: { name: user?.name, email: user?.email, contact: user?.phone },
        handler: async (response) => {
          try {
            await paymentAPI.verify({ ...response, deliveryAddress: address });
            toast.success('Payment successful! Order placed.');
            navigate('/orders');
          } catch {
            toast.error('Payment verification failed');
          }
        },
        modal: { ondismiss: () => setLoading(false) },
        theme: { color: '#e94560' },
      };
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => { toast.error('Payment failed'); setLoading(false); });
      rzp.open();
    } catch { setLoading(false); }
  };

  if (!cart.items?.length) {
    return null;
  }

  return (
    <div className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-8">Checkout</motion.h1>
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-3 space-y-6">
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" /> Delivery Address</h2>
              <div className="space-y-3">
                <input type="text" placeholder="Street Address" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} className="input-field" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="input-field" />
                  <input type="text" placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="input-field" />
                </div>
                <input type="text" placeholder="ZIP Code" value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} className="input-field" />
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Truck className="w-5 h-5 text-primary" /> Payment Options</h2>
              <div className="grid gap-3">
                {paymentOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = paymentMethod === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPaymentMethod(option.id)}
                      className={`flex items-center justify-between w-full rounded-2xl border p-4 text-left transition-all ${
                        isSelected ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{option.label}</p>
                          <p className="text-xs text-gray-400">{option.subtitle}</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 ${isSelected ? 'border-primary bg-primary' : 'border-gray-500'}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="glass-card p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {cart.items.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm"><span className="text-gray-400">{item.name} x{item.quantity}</span><span className="text-white">{formatPrice(item.price * item.quantity)}</span></div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>{formatPrice(cart.totalPrice)}</span></div>
                <div className="flex justify-between text-green-500"><span>Delivery</span><span>Free</span></div>
                <div className="border-t border-white/10 pt-2 flex justify-between text-xl font-bold"><span>Total</span><span className="text-primary">{formatPrice(cart.totalPrice)}</span></div>
              </div>
              <button onClick={handlePayment} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 mt-6">
                {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><CreditCard className="w-5 h-5" /> {paymentMethod === 'cod' ? 'Place Order' : `Pay ${formatPrice(cart.totalPrice)}`}</>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
