import { motion } from 'framer-motion';
import { ChefHat, Award, Heart, Users } from 'lucide-react';

const fadeUp = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function About() {
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our <span className="gradient-text">Story</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">From a small kitchen to your doorstep — we're on a mission to deliver happiness, one pizza at a time.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80" alt="Our Kitchen" className="rounded-2xl shadow-2xl w-full" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold mb-6">Born from a Love for <span className="gradient-text">Great Food</span></h2>
            <p className="text-gray-400 mb-4">Pizza Delivery started in 2020 with a simple vision: to bring restaurant-quality pizza to every doorstep. What began as a small operation has grown into one of the most beloved food delivery services.</p>
            <p className="text-gray-400 mb-4">We source the freshest ingredients daily, our dough is made from scratch, and every pizza is handcrafted with care. We don't just make pizza — we create experiences.</p>
            <p className="text-gray-400">With thousands of happy customers and a team of passionate food lovers, we continue to innovate and delight. Your satisfaction is our secret ingredient.</p>
          </motion.div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {[
            { icon: ChefHat, value: '50+', label: 'Expert Chefs' },
            { icon: Award, value: '15+', label: 'Awards Won' },
            { icon: Heart, value: '50K+', label: 'Happy Customers' },
            { icon: Users, value: '100K+', label: 'Orders Delivered' },
          ].map(({ icon: Icon, value, label }, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-8 text-center">
              <Icon className="w-10 h-10 text-primary mx-auto mb-4" />
              <p className="text-3xl font-bold gradient-text mb-1">{value}</p>
              <p className="text-gray-400">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
