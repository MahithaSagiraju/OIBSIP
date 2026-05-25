import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Truck, Shield, ChefHat } from 'lucide-react';
import { pizzaAPI } from '../services/api';
import { PizzaGridSkeleton } from '../components/LoadingSkeleton';

const fadeUp = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

const Hero = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-dark via-secondary to-dark" />
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 25% 50%, #e94560 0%, transparent 50%), radial-gradient(circle at 75% 50%, #ffd700 0%, transparent 50%)' }} />
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <motion.span initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6">
            🔥 Hot & Fresh Delivery
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Your Favorite <span className="gradient-text">Pizza</span><br />Delivered Hot & Fresh
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-lg">Experience the perfect blend of fresh ingredients, authentic recipes, and lightning-fast delivery. Your pizza journey starts here.</p>
          <div className="flex gap-4">
            <Link to="/builder" className="btn-primary text-lg flex items-center gap-2">Build Your Pizza <ArrowRight className="w-5 h-5" /></Link>
            <Link to="/about" className="btn-outline text-lg">Learn More</Link>
          </div>
          <div className="flex gap-8 mt-12">
            {[{ icon: Star, label: '4.9 Rating', sub: '2k+ reviews' }, { icon: Clock, label: '30 Min', sub: 'Delivery time' }, { icon: ChefHat, label: 'Artisan', sub: 'Made fresh' }].map(({ icon: Icon, label, sub }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><Icon className="w-6 h-6 text-primary" /></div>
                <div><p className="text-white font-semibold">{label}</p><p className="text-gray-500 text-sm">{sub}</p></div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="relative hidden lg:block">
          <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary/30 to-accent/30 blur-3xl absolute -top-20 -left-20" />
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80" alt="Pizza" className="rounded-3xl shadow-2xl w-full" />
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }} className="absolute -bottom-6 -left-6 glass-card p-4 flex items-center gap-3">
              <Star className="w-8 h-8 text-accent fill-accent" />
              <div><p className="font-bold text-lg">4.9</p><p className="text-gray-400 text-sm">Customer Rating</p></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const FeaturedPizzas = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    pizzaAPI.getAll({ category: 'featured' }).then(({ data }) => setPizzas(data.pizzas)).finally(() => setLoading(false));
  }, []);
  return (
    <section className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-16">
          <span className="text-primary font-medium">Our Menu</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">Featured Pizzas</h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">Handcrafted with premium ingredients, each pizza is a masterpiece of flavor.</p>
        </motion.div>
        {loading ? <PizzaGridSkeleton /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pizzas.map((pizza, i) => (
              <motion.div key={pizza._id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card overflow-hidden group hover:border-primary/30 transition-all duration-500">
                <div className="relative overflow-hidden h-52">
                  <img src={pizza.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80'} alt={pizza.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  {pizza.isOffer && (
                    <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-lg text-sm font-bold">{pizza.offerLabel || 'OFFER'}</span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-1">
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <span className="text-white text-sm">{pizza.rating}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{pizza.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{pizza.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary">₹{pizza.price}</span>
                      {pizza.originalPrice && <span className="text-gray-500 line-through text-sm">₹{pizza.originalPrice}</span>}
                    </div>
                    <Link to={`/builder?pizza=${pizza._id}`} className="btn-primary py-2 px-4 text-sm">Order Now</Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const Offers = () => (
  <section className="py-24 bg-card">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div {...fadeUp} className="text-center mb-16">
        <span className="text-accent font-medium">Deals & Offers</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2">Today's Special Deals</h2>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { title: 'Buy 1 Get 1 Free', desc: 'On all large pizzas. Use code BOGO50', color: 'from-primary to-red-700' },
          { title: 'New User Offer', desc: 'Flat 30% off on your first order. Min order ₹299', color: 'from-secondary to-blue-800' },
          { title: 'Free Delivery', desc: 'On orders above ₹499. No code needed!', color: 'from-green-600 to-green-800' },
        ].map((offer, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className={`rounded-2xl p-8 bg-gradient-to-br ${offer.color} text-white`}>
            <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
            <p className="text-white/80 mb-6">{offer.desc}</p>
            <Link to="/builder" className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-xl px-5 py-2.5 font-medium hover:bg-white/30 transition-all">Order Now <ArrowRight className="w-4 h-4" /></Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const WhyChooseUs = () => (
  <section className="py-24 bg-dark">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div {...fadeUp} className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">Why Choose Us</h2>
      </motion.div>
      <div className="grid md:grid-cols-4 gap-8">
        {[
          { icon: ChefHat, title: 'Expert Chefs', desc: 'Our chefs bring years of experience and passion to every pizza' },
          { icon: Truck, title: 'Fast Delivery', desc: 'Lightning-fast delivery right to your doorstep, piping hot' },
          { icon: Shield, title: 'Quality Promise', desc: '100% fresh ingredients with no compromises on quality' },
          { icon: Star, title: 'Best Taste', desc: 'Award-winning recipes that keep our customers coming back' },
        ].map(({ icon: Icon, title, desc }, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-8 text-center hover:border-primary/30 transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-5"><Icon className="w-8 h-8 text-white" /></div>
            <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
            <p className="text-gray-400 text-sm">{desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const testimonials = [
    { name: 'Priya Sharma', text: 'Best pizza delivery service! The custom pizza builder is amazing. I love how fresh everything tastes.', rating: 5, role: 'Regular Customer' },
    { name: 'Rahul Verma', text: 'The Stuffed Crust pizza is incredible. Delivery was super fast and the pizza was still hot!', rating: 5, role: 'Food Enthusiast' },
    { name: 'Ananya Patel', text: 'I love the Vegan Cheese option. Finally a pizza place that caters to everyone. Highly recommended!', rating: 5, role: 'Health Conscious' },
  ];
  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-16">
          <span className="text-primary font-medium">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">What Our Customers Say</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="glass-card p-8">
              <div className="flex gap-1 mb-4">{Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="w-5 h-5 text-accent fill-accent" />)}</div>
              <p className="text-gray-300 mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-lg">{t.name[0]}</div>
                <div><p className="text-white font-semibold">{t.name}</p><p className="text-gray-500 text-sm">{t.role}</p></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-primary to-red-700 opacity-90" />
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div {...fadeUp}>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to Taste the Best Pizza?</h2>
        <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">Build your perfect pizza now and get it delivered hot & fresh in 30 minutes or less!</p>
        <Link to="/builder" className="inline-flex items-center gap-2 bg-white text-primary font-bold py-4 px-8 rounded-xl hover:bg-gray-100 transition-all text-lg">Build Your Pizza <ArrowRight className="w-5 h-5" /></Link>
      </motion.div>
    </div>
  </section>
);

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPizzas />
      <Offers />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
}
