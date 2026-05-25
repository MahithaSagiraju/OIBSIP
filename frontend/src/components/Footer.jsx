import { Link } from 'react-router-dom';
import { Pizza, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => (
  <footer className="bg-card border-t border-white/10 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <Pizza className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold gradient-text">Pizza Delivery</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">Hot & fresh pizza delivered straight to your door. Made with love and the finest ingredients.</p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <div className="space-y-2">
            <Link to="/" className="block text-gray-400 hover:text-primary text-sm transition-colors">Home</Link>
            <Link to="/about" className="block text-gray-400 hover:text-primary text-sm transition-colors">About Us</Link>
            <Link to="/contact" className="block text-gray-400 hover:text-primary text-sm transition-colors">Contact</Link>
            <Link to="/builder" className="block text-gray-400 hover:text-primary text-sm transition-colors">Pizza Builder</Link>
          </div>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Info</h3>
          <div className="space-y-3 text-sm text-gray-400">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> 123 Pizza Street, Foodville, India</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +91 98765 43210</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> hello@pizzadelivery.com</p>
          </div>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-lightCard flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Pizza Delivery. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
