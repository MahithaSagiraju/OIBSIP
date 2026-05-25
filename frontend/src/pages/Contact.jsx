import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get In <span className="gradient-text">Touch</span></h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">Have a question, feedback, or just want to say hi? We'd love to hear from you!</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="space-y-8">
              {[
                { icon: Mail, label: 'Email', value: 'hello@pizzadelivery.com' },
                { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
                { icon: MapPin, label: 'Address', value: '123 Pizza Street, Foodville, India' },
              ].map(({ icon: Icon, label, value }, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center shrink-0"><Icon className="w-6 h-6 text-white" /></div>
                  <div><p className="text-white font-semibold mb-1">{label}</p><p className="text-gray-400">{value}</p></div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass-card p-8 space-y-5">
            <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="input-field" />
            <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="input-field" />
            <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className="input-field" />
            <textarea rows={5} placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required className="input-field resize-none" />
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2"><Send className="w-5 h-5" /> Send Message</button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
