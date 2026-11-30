const mongoose = require('mongoose'); // import

// structure and rules for a product
const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'] },

  description: { type: String, required: [true, 'Description is required'] },

  // number, must be provided and greater than 0
  price: {
    type: Number,
    required: [true, 'Price is required'],
    validate: {
      validator: (v) => v > 0,
      message: 'Price must be greater than 0',
    },
  },

  // text, must be provided
  category: { type: String, required: [true, 'Category is required'] },

  // True or false, becomes true if not provided
  inStock: { type: Boolean, default: true },

  // List of text values, e.g. ["sale", "new"]
  tags: [String],

  // Date, set to the current time when the product is created
  createdAt: { type: Date, default: Date.now },
});

// Turn the schema into a model named "Product" and export it
// so other files (like the routes) can use it
module.exports = mongoose.model('Product', productSchema);
