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

// UPDATE a product by id
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE a product by id
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    handleError(res, error);
  }
});

// READ all products with filtering, sorting and pagination
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, sortBy } = req.query;

    
    const filter = {};
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    //  Build the sort
    let sort = {};
    if (sortBy === 'price_asc') sort = { price: 1 };
    if (sortBy === 'price_desc') sort = { price: -1 };

    // Pagination (default page 1, limit 10)
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit) || 10, 1);
    const skip = (page - 1) * limit;

    //  Run the query
    const products = await Product.find(filter).sort(sort).skip(skip).limit(limit);

    res.json(products);
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
