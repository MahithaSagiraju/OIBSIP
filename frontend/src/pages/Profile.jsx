import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zip: user?.address?.zip || '',
    },
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(form);
    } catch { } finally { setLoading(false); }
  };

  return (
    <div className="py-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-8">My Profile</h1>
        </motion.div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass-card p-8 space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Personal Information</h2>
            <div>
              <label className="text-sm text-gray-400 block mb-1">Full Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="input-field" />
            </div>
            <div>
              <label className="text-sm text-gray-400 block mb-1">Email</label>
              <input type="email" value={user?.email || ''} disabled className="input-field opacity-60" />
            </div>
            <div>
              <label className="text-sm text-gray-400 block mb-1">Phone</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
            </div>
          </div>
          <div className="glass-card p-8 space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" /> Delivery Address</h2>
            <div>
              <label className="text-sm text-gray-400 block mb-1">Street</label>
              <input type="text" value={form.address.street} onChange={(e) => setForm({ ...form, address: { ...form.address, street: e.target.value } })} className="input-field" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-400 block mb-1">City</label>
                <input type="text" value={form.address.city} onChange={(e) => setForm({ ...form, address: { ...form.address, city: e.target.value } })} className="input-field" />
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1">State</label>
                <input type="text" value={form.address.state} onChange={(e) => setForm({ ...form, address: { ...form.address, state: e.target.value } })} className="input-field" />
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-400 block mb-1">ZIP Code</label>
              <input type="text" value={form.address.zip} onChange={(e) => setForm({ ...form, address: { ...form.address, zip: e.target.value } })} className="input-field" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save className="w-5 h-5" /> Save Changes</>}
          </button>
        </form>
      </div>
    </div>
  );
}
