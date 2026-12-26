
const express = require('express');
const mongoose = require('mongoose');

const Enquiry = require('../models/Enquiry');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// PUBLIC: Submit enquiry from Contact page
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (
      typeof name !== 'string' ||
      typeof phone !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !phone.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Name, phone and message are required.',
      });
    }

    if (email !== undefined && typeof email !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Invalid email.',
      });
    }

    const enquiry = await Enquiry.create({
      name: name.trim(),
      email: email ? email.trim().toLowerCase() : '',
      phone: phone.trim(),
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully.',
      data: enquiry,
    });
  } catch (error) {
    console.error('Create enquiry error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to submit enquiry.',
    });
  }
});

// ADMIN: Get all enquiries
router.get('/', authMiddleware, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: enquiries,
    });
  } catch (error) {
    console.error('Fetch enquiries error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch enquiries.',
    });
  }
});

// ADMIN: Update enquiry status
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry ID.',
      });
    }

    if (!['New', 'Contacted', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry status.',
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Enquiry status updated.',
      data: enquiry,
    });
  } catch (error) {
    console.error('Update enquiry error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to update enquiry.',
    });
  }
});

// ADMIN: Delete enquiry
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry ID.',
      });
    }

    const enquiry = await Enquiry.findByIdAndDelete(id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Enquiry deleted successfully.',
    });
  } catch (error) {
    console.error('Delete enquiry error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to delete enquiry.',
    });
  }
});

module.exports = router;