import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, ChefHat, Truck, CheckCircle } from 'lucide-react';
import { orderAPI } from '../services/api';
import { formatPrice } from '../utils/formatPrice';
import { TableSkeleton } from '../components/LoadingSkeleton';

const statusIcons = {
  'Order Received': Package,
  'In Kitchen': ChefHat,
  'Preparing': Clock,
  'Out for Delivery': Truck,
  'Delivered': CheckCircle,
};

const statusColors = {
  'Order Received': 'bg-blue-500',
  'In Kitchen': 'bg-yellow-500',
  'Preparing': 'bg-orange-500',
  'Out for Delivery': 'bg-purple-500',
  'Delivered': 'bg-green-500',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getMine().then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="py-24 max-w-4xl mx-auto px-4"><TableSkeleton /></div>;

  return (
    <div className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-8">My Orders ({orders.length})</motion.h1>
        {orders.length === 0 ? (
          <div className="text-center py-20"><Package className="w-20 h-20 text-gray-600 mx-auto mb-4" /><p className="text-gray-400 text-lg">No orders yet</p></div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => {
              const StatusIcon = statusIcons[order.orderStatus] || Package;
              const statusColor = statusColors[order.orderStatus] || 'bg-gray-500';
              return (
                <motion.div key={order._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-400">Order #{order._id.slice(-8)}</p>
                      <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-white ${statusColor}`}>
                        <StatusIcon className="w-3.5 h-3.5" /> {order.orderStatus}
                      </span>
                      <span className="text-lg font-bold text-primary">{formatPrice(order.totalAmount)}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {order.items?.map((item, j) => (
                      <div key={j} className="flex justify-between text-sm bg-white/5 rounded-xl px-4 py-2">
                        <span className="text-gray-300">{item.name} <span className="text-gray-500">x{item.quantity}</span></span>
                        <span className="text-white">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
