
const express = require('express');
const router = express.Router();

const Homepage = require('../models/Homepage');

// GET: Homepage Content
router.get('/', async (req, res) => {
  try {
    let homepage = await Homepage.findOne();

    if (!homepage) {
      homepage = await Homepage.create({});
    }

    res.status(200).json({
      success: true,
      data: homepage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// PUT: Update Homepage Content
router.put('/', async (req, res) => {
  try {
    let homepage = await Homepage.findOne();

    if (!homepage) {
      homepage = await Homepage.create(req.body);
    } else {
      homepage = await Homepage.findByIdAndUpdate(
        homepage._id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );
    }

    res.status(200).json({
      success: true,
      message: 'Homepage updated successfully',
      data: homepage,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
