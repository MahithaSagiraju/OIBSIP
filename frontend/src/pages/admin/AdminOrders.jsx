import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { orderAPI } from '../../services/api';
import { formatPrice } from '../../utils/formatPrice';
import toast from 'react-hot-toast';

const statuses = ['Order Received', 'In Kitchen', 'Preparing', 'Out for Delivery', 'Delivered'];
const statusColors = {
  'Order Received': 'bg-blue-500',
  'In Kitchen': 'bg-yellow-500',
  'Preparing': 'bg-orange-500',
  'Out for Delivery': 'bg-purple-500',
  'Delivered': 'bg-green-500',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const fetchOrders = () => {
    setLoading(true);
    const params = {};
    if (filter) params.status = filter;
    orderAPI.getAll(params).then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await orderAPI.updateStatus(id, status);
      toast.success(`Status updated to ${status}`);
      fetchOrders();
    } catch { }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Order Management</h1>
      <div className="flex flex-wrap gap-3 mb-6">
        <button onClick={() => setFilter('')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${!filter ? 'bg-primary text-white' : 'bg-white/5 text-gray-400'}`}>All</button>
        {statuses.map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === s ? 'bg-primary text-white' : 'bg-white/5 text-gray-400'}`}>{s}</button>
        ))}
      </div>
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" /></div>
        ) : orders.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No orders found</p>
        ) : orders.map((order, i) => (
          <motion.div key={order._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="glass-card p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-white font-semibold">Order #{order._id.slice(-8)}</p>
                  <p className="text-gray-500 text-sm">{order.userId?.name || 'Unknown'} &middot; {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-primary">{formatPrice(order.totalAmount)}</span>
                <span className={`px-3 py-1.5 rounded-full text-xs font-medium text-white ${statusColors[order.orderStatus]}`}>{order.orderStatus}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-4">
              {order.items?.map((item, j) => (
                <div key={j} className="bg-white/5 rounded-xl px-3 py-2 text-sm">
                  <p className="text-white">{item.name}</p>
                  <p className="text-gray-500">x{item.quantity}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {statuses.map((s) => {
                const currentIdx = statuses.indexOf(order.orderStatus);
                const sIdx = statuses.indexOf(s);
                return (
                  <button
                    key={s}
                    onClick={() => updateStatus(order._id, s)}
                    disabled={sIdx <= currentIdx}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      s === order.orderStatus ? statusColors[s] + ' text-white' :
                      sIdx < currentIdx ? 'bg-green-500/20 text-green-500' :
                      'bg-white/5 text-gray-500 hover:bg-white/10'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
