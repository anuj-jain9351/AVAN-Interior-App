
const express = require('express');
const router = express.Router();

const Space = require('../models/Space');

// GET: All Spaces
router.get('/', async (req, res) => {
  try {
    const spaces = await Space.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: spaces,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST: Add Space
router.post('/', async (req, res) => {
  try {
    const space = await Space.create(req.body);

    res.status(201).json({
      success: true,
      data: space,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// PUT: Update Space
router.put('/:id', async (req, res) => {
  try {
    const space = await Space.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!space) {
      return res.status(404).json({
        success: false,
        message: 'Space not found',
      });
    }

    res.status(200).json({
      success: true,
      data: space,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE: Remove Space
router.delete('/:id', async (req, res) => {
  try {
    const space = await Space.findByIdAndDelete(req.params.id);

    if (!space) {
      return res.status(404).json({
        success: false,
        message: 'Space not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Space deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
