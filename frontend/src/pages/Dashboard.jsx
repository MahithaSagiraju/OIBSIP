import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, ShoppingBag, User, Clock, ChefHat, Truck, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import { formatPrice } from '../utils/formatPrice';

const statusColors = {
  'Order Received': 'bg-blue-500',
  'In Kitchen': 'bg-yellow-500',
  'Preparing': 'bg-orange-500',
  'Out for Delivery': 'bg-purple-500',
  'Delivered': 'bg-green-500',
};

const statusIcons = {
  'Order Received': Package,
  'In Kitchen': ChefHat,
  'Preparing': Clock,
  'Out for Delivery': Truck,
  'Delivered': CheckCircle,
};

const statusSteps = ['Order Received', 'In Kitchen', 'Preparing', 'Out for Delivery', 'Delivered'];

export default function Dashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    orderAPI.getMine().then(({ data }) => setOrders(data.orders));
  }, []);

  const activeOrders = orders.filter((o) => o.orderStatus !== 'Delivered');
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}!</h1>
          <p className="text-gray-400 mb-8">Here's your pizza overview.</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: ShoppingBag, label: 'Total Orders', value: orders.length, color: 'text-blue-500' },
            { icon: Clock, label: 'Active Orders', value: activeOrders.length, color: 'text-yellow-500' },
            { icon: CheckCircle, label: 'Delivered', value: orders.filter((o) => o.orderStatus === 'Delivered').length, color: 'text-green-500' },
            { icon: Package, label: 'Pending', value: orders.filter((o) => o.paymentStatus === 'pending').length, color: 'text-red-500' },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5 text-center">
              <Icon className={`w-8 h-8 ${color} mx-auto mb-2`} />
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-gray-400 text-sm">{label}</p>
            </motion.div>
          ))}
        </div>
        {activeOrders.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Active Orders</h2>
            <div className="space-y-4">
              {activeOrders.map((order) => {
                const currentStep = statusSteps.indexOf(order.orderStatus);
                return (
                  <div key={order._id} className="glass-card p-6">
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-sm text-gray-400">Order #{order._id.slice(-8)}</p>
                      <p className="text-lg font-bold text-primary">{formatPrice(order.totalAmount)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      {statusSteps.map((step, i) => {
                        const Icon = statusIcons[step];
                        const isCompleted = i <= currentStep;
                        const isCurrent = i === currentStep;
                        return (
                          <div key={step} className="flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isCompleted ? statusColors[step] : 'bg-white/10'} ${isCurrent ? 'ring-2 ring-white' : ''}`}>
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <p className="text-xs mt-1 text-center text-gray-400 hidden sm:block">{step}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Recent Orders</h2>
            <Link to="/orders" className="text-primary hover:underline text-sm">View All</Link>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => {
              const StatusIcon = statusIcons[order.orderStatus];
              return (
                <div key={order._id} className="glass-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <StatusIcon className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-white font-medium">Order #{order._id.slice(-8)}</p>
                      <p className="text-gray-500 text-sm">{order.items?.length} items</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-primary font-bold">{formatPrice(order.totalAmount)}</p>
                    <p className={`text-xs ${statusColors[order.orderStatus]?.replace('bg-', 'text-')}`}>{order.orderStatus}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link to="/builder" className="btn-primary">Create New Pizza</Link>
        </div>
      </div>
    </div>
  );
}
