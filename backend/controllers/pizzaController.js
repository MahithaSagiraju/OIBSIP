import Pizza from '../models/Pizza.js';

export const getPizzas = async (req, res) => {
  try {
    const { category, search } = req.query;
    const query = {};
    if (category) query.category = category;
    if (search) query.name = { $regex: search, $options: 'i' };
    const pizzas = await Pizza.find(query).sort('-createdAt');
    res.json({ success: true, pizzas });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPizza = async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (!pizza) return res.status(404).json({ success: false, message: 'Pizza not found' });
    res.json({ success: true, pizza });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createPizza = async (req, res) => {
  try {
    const pizza = await Pizza.create(req.body);
    res.status(201).json({ success: true, pizza });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePizza = async (req, res) => {
  try {
    const pizza = await Pizza.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!pizza) return res.status(404).json({ success: false, message: 'Pizza not found' });
    res.json({ success: true, pizza });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deletePizza = async (req, res) => {
  try {
    const pizza = await Pizza.findByIdAndDelete(req.params.id);
    if (!pizza) return res.status(404).json({ success: false, message: 'Pizza not found' });
    res.json({ success: true, message: 'Pizza deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
