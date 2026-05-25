import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit3, Trash2, Package, AlertTriangle } from 'lucide-react';
import { adminAPI } from '../../services/api';
import toast from 'react-hot-toast';

const categories = ['all', 'base', 'sauce', 'cheese', 'veggies', 'meat'];

export default function AdminInventory() {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ itemName: '', category: 'base', quantity: '', threshold: '', unit: 'units', price: '' });

  const fetchInventory = () => {
    setLoading(true);
    const params = {};
    if (category !== 'all') params.category = category;
    if (search) params.search = search;
    adminAPI.getInventory(params).then(({ data }) => setInventory(data.inventory)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchInventory(); }, [category, search]);

  const openAdd = () => {
    setForm({ itemName: '', category: 'base', quantity: '', threshold: '', unit: 'units', price: '' });
    setModal('add');
  };

  const openEdit = (item) => {
    setForm({ itemName: item.itemName, category: item.category, quantity: item.quantity, threshold: item.threshold, unit: item.unit, price: item.price });
    setModal({ type: 'edit', id: item._id });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modal === 'add') {
        await adminAPI.addInventory(form);
        toast.success('Item added');
      } else {
        await adminAPI.updateInventory(modal.id, form);
        toast.success('Item updated');
      }
      setModal(null);
      fetchInventory();
    } catch { }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return;
    try {
      await adminAPI.deleteInventory(id);
      toast.success('Item deleted');
      fetchInventory();
    } catch { }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Inventory Management</h1>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus className="w-5 h-5" /> Add Item</button>
      </div>
      <div className="flex flex-wrap gap-4 mb-6">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === cat ? 'bg-primary text-white' : 'bg-white/5 text-gray-400 hover:text-white'}`}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-12" placeholder="Search inventory..." />
      </div>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 text-left text-gray-400 text-sm">
                <th className="p-4 font-medium">Item</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Quantity</th>
                <th className="p-4 font-medium">Threshold</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="text-center py-8"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" /></td></tr>
              ) : inventory.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No items found</td></tr>
              ) : inventory.map((item) => (
                <tr key={item._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4 text-white font-medium">{item.itemName}</td>
                  <td className="p-4 text-gray-400">{item.category}</td>
                  <td className="p-4"><span className={`font-semibold ${item.quantity <= item.threshold ? 'text-red-400' : 'text-green-400'}`}>{item.quantity}</span></td>
                  <td className="p-4 text-gray-400">{item.threshold}</td>
                  <td className="p-4">
                    {item.quantity <= item.threshold ? (
                      <span className="flex items-center gap-1 text-red-400 text-sm"><AlertTriangle className="w-4 h-4" /> Low Stock</span>
                    ) : <span className="text-green-400 text-sm">In Stock</span>}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(item)} className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-all"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(item._id)} className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-all"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {modal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setModal(null)}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-card border border-white/10 rounded-2xl p-8 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold mb-6">{modal === 'add' ? 'Add Inventory Item' : 'Edit Item'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Item Name" value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} required className="input-field" />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                {categories.filter(c => c !== 'all').map((c) => (<option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>))}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required className="input-field" />
                <input type="number" placeholder="Threshold" value={form.threshold} onChange={(e) => setForm({ ...form, threshold: e.target.value })} required className="input-field" />
              </div>
              <input type="text" placeholder="Unit (e.g. units, g, ml)" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="input-field" />
              <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" />
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1">{modal === 'add' ? 'Add Item' : 'Update'}</button>
                <button type="button" onClick={() => setModal(null)} className="btn-outline flex-1">Cancel</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
