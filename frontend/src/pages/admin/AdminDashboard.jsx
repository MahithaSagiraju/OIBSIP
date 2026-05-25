import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, ShoppingBag, DollarSign, Clock, Package } from 'lucide-react';
import { adminAPI, orderAPI } from '../../services/api';
import { formatPrice } from '../../utils/formatPrice';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    adminAPI.getAnalytics().then(({ data }) => setAnalytics(data.analytics));
    orderAPI.getAll({}).then(({ data }) => setOrders(data.orders));
  }, []);

  if (!analytics) return <div className="flex items-center justify-center h-64"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  const stats = [
    { icon: Users, label: 'Total Users', value: analytics.totalUsers, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { icon: ShoppingBag, label: 'Total Orders', value: analytics.totalOrders, color: 'text-green-500', bg: 'bg-green-500/10' },
    { icon: DollarSign, label: 'Revenue', value: formatPrice(analytics.totalRevenue), color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Clock, label: 'Pending Orders', value: analytics.pendingOrders, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  ];

  return (
    <div>
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-8">Admin Dashboard</motion.h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map(({ icon: Icon, label, value, color, bg }, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-6">
            <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4`}><Icon className={`w-6 h-6 ${color}`} /></div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-gray-400 text-sm">{label}</p>
          </motion.div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {orders.slice(0, 5).map((order) => (
              <div key={order._id} className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3">
                <div>
                  <p className="text-white font-medium">#{order._id.slice(-8)}</p>
                  <p className="text-gray-500 text-sm">{order.userId?.name || 'Unknown'}</p>
                </div>
                <div className="text-right">
                  <p className="text-primary font-bold">{formatPrice(order.totalAmount)}</p>
                  <p className="text-xs text-gray-500">{order.orderStatus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4">Low Stock Items</h2>
          <div className="space-y-3">
            {analytics.lowStockItems?.length > 0 ? analytics.lowStockItems.map((item) => (
              <div key={item._id} className="flex items-center justify-between bg-red-500/10 rounded-xl px-4 py-3 border border-red-500/20">
                <div>
                  <p className="text-white font-medium">{item.itemName}</p>
                  <p className="text-gray-500 text-sm">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-red-400 font-bold">{item.quantity}</p>
                  <p className="text-xs text-gray-500">Threshold: {item.threshold}</p>
                </div>
              </div>
            )) : <p className="text-gray-400 text-center py-4">All items are well stocked</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
