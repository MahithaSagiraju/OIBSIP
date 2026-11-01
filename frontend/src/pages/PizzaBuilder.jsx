import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, ShoppingCart, Check, Pizza, Sparkles } from 'lucide-react';
import { bases, sauces, cheeses, veggies, meats } from '../utils/pizzaData';
import { useCart } from '../context/CartContext';
import { pizzaAPI } from '../services/api';
import { formatPrice } from '../utils/formatPrice';
import toast from 'react-hot-toast';

const steps = ['Base', 'Sauce', 'Cheese', 'Veggies', 'Meat'];

export default function PizzaBuilder() {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const pizzaId = searchParams.get('pizza');
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [isCustomMode, setIsCustomMode] = useState(!pizzaId);
  const [step, setStep] = useState(0);
  const [custom, setCustom] = useState({ base: null, sauce: null, cheese: null, veggies: [], meats: [] });

  useEffect(() => {
    if (!pizzaId) {
      setSelectedPizza(null);
      setIsCustomMode(true);
      return;
    }

    const loadPizza = async () => {
      try {
        const { data } = await pizzaAPI.get(pizzaId);
        setSelectedPizza(data.pizza);
        setIsCustomMode(false);
      } catch {
        setSelectedPizza(null);
        setIsCustomMode(true);
      }
    };

    loadPizza();
  }, [pizzaId]);

  const toggleVeggie = (name) => {
    setCustom((prev) => ({
      ...prev,
      veggies: prev.veggies.includes(name) ? prev.veggies.filter((v) => v !== name) : [...prev.veggies, name],
    }));
  };

  const toggleMeat = (name) => {
    setCustom((prev) => ({
      ...prev,
      meats: prev.meats.includes(name) ? prev.meats.filter((m) => m !== name) : [...prev.meats, name],
    }));
  };

  const basePrice = 199;
  const extrasPrice =
    (custom.base ? bases.find((b) => b.name === custom.base)?.price || 0 : 0) +
    (custom.sauce ? sauces.find((s) => s.name === custom.sauce)?.price || 0 : 0) +
    (custom.cheese ? cheeses.find((c) => c.name === custom.cheese)?.price || 0 : 0) +
    custom.veggies.reduce((sum, v) => sum + (veggies.find((veg) => veg.name === v)?.price || 0), 0) +
    custom.meats.reduce((sum, m) => sum + (meats.find((meat) => meat.name === m)?.price || 0), 0);

  const totalPrice = basePrice + extrasPrice;

  const handleAddToCart = async () => {
    if (!isCustomMode) {
      if (!selectedPizza) return;
      await addToCart({
        pizzaId: selectedPizza._id,
        name: selectedPizza.name,
        quantity: 1,
        price: Number(selectedPizza.price),
      });
      toast.success(`${selectedPizza.name} added to cart!`);
      return;
    }

    if (!custom.base || !custom.sauce || !custom.cheese) {
      toast.error('Please select base, sauce, and cheese');
      return;
    }
    await addToCart({
      base: custom.base,
      sauce: custom.sauce,
      cheese: custom.cheese,
      veggies: custom.veggies,
      meats: custom.meats,
      quantity: 1,
      price: totalPrice,
      name: `${custom.base} Pizza`,
    });
    toast.success('Added to cart!');
  };

  const renderOptions = (options, selected, onSelect, multi = false) => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {options.map((opt, i) => {
        const isSelected = multi ? selected.includes(opt.name) : selected === opt.name;
        return (
          <motion.button
            key={opt.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(opt.name)}
            className={`relative p-5 rounded-2xl border-2 text-left transition-all duration-300 ${
              isSelected ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10' : 'border-white/10 bg-card hover:border-white/30'
            }`}
          >
            <span className="text-3xl mb-2 block">{opt.icon}</span>
            <p className="text-white font-semibold">{opt.name}</p>
            <p className="text-gray-400 text-sm mt-1">{opt.price > 0 ? `+${formatPrice(opt.price)}` : 'Free'}</p>
            {isSelected && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );

  if (!isCustomMode && selectedPizza) {
    return (
      <div className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="relative min-h-[280px]">
                <img src={selectedPizza.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80'} alt={selectedPizza.name} className="w-full h-full object-cover" />
                {selectedPizza.isOffer && (
                  <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold">{selectedPizza.offerLabel || 'Offer'}</span>
                )}
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-primary text-sm font-medium mb-3"><Sparkles className="w-4 h-4" /> Recommended for you</div>
                <h1 className="text-4xl font-bold mb-3">{selectedPizza.name}</h1>
                <p className="text-gray-400 mb-6">{selectedPizza.description}</p>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl font-bold text-primary">₹{selectedPizza.price}</span>
                  {selectedPizza.originalPrice && <span className="text-gray-500 line-through text-lg">₹{selectedPizza.originalPrice}</span>}
                </div>
                <div className="flex flex-wrap gap-3 mb-6">
                  {(selectedPizza.ingredients || []).map((ingredient) => (
                    <span key={ingredient} className="px-3 py-1 rounded-full bg-white/5 text-gray-300 text-sm border border-white/10">{ingredient}</span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={handleAddToCart} className="btn-primary flex items-center gap-2"><ShoppingCart className="w-5 h-5" /> Add to Cart</button>
                  <Link to="/builder" onClick={() => setIsCustomMode(true)} className="btn-outline">Build Your Own</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Build Your <span className="gradient-text">Perfect Pizza</span></h1>
          <p className="text-gray-400">Customize every ingredient to create your dream pizza</p>
        </motion.div>
        <div className="flex items-center justify-center gap-2 mb-12">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <button onClick={() => setStep(i)} className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                i === step ? 'bg-primary text-white' : i < step ? 'bg-green-500/20 text-green-500' : 'bg-white/5 text-gray-500'
              }`}>
                {i < step ? <Check className="w-4 h-4" /> : <span>{i + 1}</span>}
                <span className="hidden sm:inline text-sm font-medium">{s}</span>
              </button>
              {i < steps.length - 1 && <div className={`w-8 h-0.5 ${i < step ? 'bg-green-500' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold mb-6">Step {step + 1}: Choose {steps[step]}</h2>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  {step === 0 && renderOptions(bases, custom.base, (name) => setCustom({ ...custom, base: name }))}
                  {step === 1 && renderOptions(sauces, custom.sauce, (name) => setCustom({ ...custom, sauce: name }))}
                  {step === 2 && renderOptions(cheeses, custom.cheese, (name) => setCustom({ ...custom, cheese: name }))}
                  {step === 3 && renderOptions(veggies, custom.veggies, toggleVeggie, true)}
                  {step === 4 && renderOptions(meats, custom.meats, toggleMeat, true)}
                </motion.div>
              </AnimatePresence>
              <div className="flex justify-between mt-8">
                <button disabled={step === 0} onClick={() => setStep(step - 1)} className="btn-outline flex items-center gap-2 disabled:opacity-50"><ChevronLeft className="w-5 h-5" /> Previous</button>
                {step < 4 ? (
                  <button onClick={() => setStep(step + 1)} className="btn-primary flex items-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                ) : (
                  <button onClick={handleAddToCart} className="btn-primary flex items-center gap-2"><ShoppingCart className="w-5 h-5" /> Add to Cart</button>
                )}
              </div>
            </div>
          </div>
          <div>
            <div className="glass-card p-8 sticky top-24">
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-center mb-6">
                <Pizza className="w-24 h-24 text-primary mx-auto" />
                <h3 className="text-xl font-bold mt-4">Your Pizza</h3>
              </motion.div>
              <div className="space-y-3 mb-6">
                <DetailRow label="Base" value={custom.base || '-'} />
                <DetailRow label="Sauce" value={custom.sauce || '-'} />
                <DetailRow label="Cheese" value={custom.cheese || '-'} />
                <DetailRow label="Veggies" value={custom.veggies.length ? custom.veggies.join(', ') : 'None'} />
                <DetailRow label="Meat" value={custom.meats.length ? custom.meats.join(', ') : 'None'} />
              </div>
              <div className="border-t border-white/10 pt-4 mb-6">
                <div className="flex justify-between text-gray-400 text-sm mb-2"><span>Base Price</span><span>{formatPrice(basePrice)}</span></div>
                <div className="flex justify-between text-gray-400 text-sm mb-2"><span>Extras</span><span>+{formatPrice(extrasPrice)}</span></div>
                <div className="flex justify-between text-2xl font-bold text-primary mt-3"><span>Total</span><span>{formatPrice(totalPrice)}</span></div>
              </div>
              <button onClick={handleAddToCart} className="btn-primary w-full flex items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5" /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-400">{label}</span>
    <span className="text-white font-medium text-right max-w-[60%]">{value}</span>
  </div>
);
