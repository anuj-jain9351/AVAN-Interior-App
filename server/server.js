
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const portfolioRoutes = require('./routes/portfolioRoutes');
const spaceRoutes = require('./routes/spaceRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const homepageRoutes = require('./routes/homepageRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const authRoutes = require('./routes/authRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const spaceHeroRoutes = require('./routes/spaceHeroRoutes');
const app = express();

const allowedOrigins = [
  'https://avan-interior-app.vercel.app',
  'https://avan-interior-studio.vercel.app',
  'http://localhost:8081',
  'http://localhost:19006',
];

app.use(
  cors({
    origin: (origin, callback) => {
      console.log('Incoming Origin:', origin);

      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log('Blocked Origin:', origin);
      return callback(null, false);
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/spaces', spaceRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/homepage', homepageRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/space-hero', spaceHeroRoutes);


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');
  })
  .catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
  });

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