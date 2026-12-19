
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const portfolioRoutes = require('./routes/portfolioRoutes');
const spaceRoutes = require('./routes/spaceRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const homepageRoutes = require('./routes/homepageRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/portfolio', portfolioRoutes);
app.use('/api/spaces', spaceRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/homepage', homepageRoutes);
// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');
  })
  .catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
  });

  
// Test API
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'AVAN Interior Backend is running',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`AVAN Backend running on port ${PORT}`);
});
