import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { DollarSign, TrendingUp, Package } from 'lucide-react';
import { adminAPI } from '../../services/api';
import { formatPrice } from '../../utils/formatPrice';

const COLORS = ['#e94560', '#0f3460', '#ffd700', '#22c55e', '#a855f7'];

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    adminAPI.getAnalytics().then(({ data }) => setAnalytics(data.analytics));
  }, []);

  if (!analytics) return <div className="flex items-center justify-center h-64"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  const orderStatusData = analytics.orderStatusCounts?.map((item) => ({ name: item._id, value: item.count })) || [];
  const revenueData = analytics.dailyRevenue?.map((item) => ({ date: item._id.slice(5), revenue: item.revenue })) || [];

  return (
    <div>
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-8">Analytics Dashboard</motion.h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><DollarSign className="w-6 h-6 text-primary" /></div>
            <div>
              <p className="text-sm text-gray-400">Total Revenue</p>
              <p className="text-2xl font-bold text-white">{formatPrice(analytics.totalRevenue)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-green-500 text-sm"><TrendingUp className="w-4 h-4" /> Growing steadily</div>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center"><Package className="w-6 h-6 text-green-500" /></div>
            <div>
              <p className="text-sm text-gray-400">Total Orders</p>
              <p className="text-2xl font-bold text-white">{analytics.totalOrders}</p>
            </div>
          </div>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center"><TrendingUp className="w-6 h-6 text-yellow-500" /></div>
            <div>
              <p className="text-sm text-gray-400">Avg Order Value</p>
              <p className="text-2xl font-bold text-white">{analytics.totalOrders > 0 ? formatPrice(Math.round(analytics.totalRevenue / analytics.totalOrders)) : formatPrice(0)}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-6">Revenue Trend (30 days)</h2>
          {revenueData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="date" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} tickFormatter={(v) => `₹${v}`} />
                <Tooltip contentStyle={{ background: '#1e2a4a', border: '1px solid #ffffff20', borderRadius: 12 }} formatter={(v) => [`₹${v}`, 'Revenue']} />
                <Line type="monotone" dataKey="revenue" stroke="#e94560" strokeWidth={2} dot={{ fill: '#e94560' }} />
              </LineChart>
            </ResponsiveContainer>
          ) : <p className="text-gray-400 text-center py-12">No data yet</p>}
        </div>
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-6">Order Status Distribution</h2>
          {orderStatusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={5} dataKey="value">
                  {orderStatusData.map((_, index) => (<Cell key={index} fill={COLORS[index % COLORS.length]} />))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1e2a4a', border: '1px solid #ffffff20', borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p className="text-gray-400 text-center py-12">No data yet</p>}
          <div className="flex flex-wrap gap-4 mt-4 justify-center">
            {orderStatusData.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-gray-400">{item.name}: <span className="text-white font-semibold">{item.value}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
