
const express = require('express');
const router = express.Router();

const Portfolio = require('../models/Portfolio');
const authMiddleware = require('../middleware/authMiddleware');

// GET: All Portfolio Projects (Public)
router.get('/', async (req, res) => {
  try {
    const projects = await Portfolio.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST: Add Portfolio Project (Admin Only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const project = await Portfolio.create(req.body);

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// PUT: Update Portfolio Project (Admin Only)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const project = await Portfolio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio project not found',
      });
    }

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE: Remove Portfolio Project (Admin Only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const project = await Portfolio.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio project not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Portfolio project deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
