// routes/productRoutes.js
const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// Turns Mongoose errors into the right status code and message
const handleError = (res, error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ message: 'Validation failed', errors: messages });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: `Invalid ${error.path}: ${error.value}` });
  }
  return res.status(500).json({ message: 'Server error', error: error.message });
};

// CREATE a product
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    handleError(res, error);
  }
});

// READ one product by id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    handleError(res, error);
  }
});


module.exports = router;
