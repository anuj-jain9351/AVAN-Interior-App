
const express = require('express');

const Portfolio = require('../models/Portfolio');
const Service = require('../models/Service');
const Enquiry = require('../models/Enquiry');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// GET: Admin Dashboard Statistics
router.get('/stats', authMiddleware, async (req, res) => {
  try {
    const [totalProjects, totalEnquiries, totalServices] =
      await Promise.all([
        Portfolio.countDocuments(),
        Enquiry.countDocuments(),
        Service.countDocuments(),
      ]);

    return res.status(200).json({
      success: true,
      data: {
        totalProjects,
        totalEnquiries,
        totalServices,
      },
    });
  } catch (error) {
    console.error('Dashboard stats error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch dashboard statistics.',
    });
  }
});

module.exports = router;
