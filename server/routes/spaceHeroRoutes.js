
const express = require('express');
const router = express.Router();

const SpaceHero = require('../models/SpaceHero');
const authMiddleware = require('../middleware/authMiddleware');

// GET: Space Hero Content (Public)
router.get('/', async (req, res) => {
  try {
    let hero = await SpaceHero.findOne();

    if (!hero) {
      hero = await SpaceHero.create({});
    }

    res.status(200).json({
      success: true,
      data: hero,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// PUT: Update Space Hero Content (Admin Only)
router.put('/', authMiddleware, async (req, res) => {
  try {
    const hero = await SpaceHero.findOneAndUpdate(
      {},
      { $set: req.body },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      success: true,
      message: 'Space Hero updated successfully',
      data: hero,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
