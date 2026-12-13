const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const wishlistRoutes = require('./routes/wishlistRoutes');
const toyRoutes = require('./routes/toyRoutes');
const authRoutes = require('./routes/authRoutes'); 
const purchaseRoutes = require("./routes/purchaseRoutes");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/toys', toyRoutes);
app.use('/api/auth', authRoutes); 
app.use("/api/purchases", purchaseRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


