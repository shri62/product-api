//variables from .env into process.env
require('dotenv').config();
//import tools and files 
const express = require('express');
const connectDB = require ('./config/connection');
const productRoutes = require('./routes/productRoutes');

//create the app and pick the port 
const app = express();
const PORT = process.env.PORT || 5000;

//middleware
app.use(express.json());
//send request all/api/ products
app.use('/api/products', productRoutes);

// connect to database and start listening 
connectDB().then(() => {
    app.listen(PORT,() => console.log(`server running on ${PORT}`));
}



);
