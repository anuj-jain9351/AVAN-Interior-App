
const express = require('express');
const router = express.Router();

const About = require('../models/About');
const authMiddleware = require('../middleware/authMiddleware');

// GET: About Page Content (Public)
router.get('/', async (req, res) => {
  try {
    let about = await About.findOne();

    if (!about) {
      about = await About.create({});
    }

    res.status(200).json({
      success: true,
      data: about,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// PUT: Update About Page Content (Admin Only)
router.put('/', authMiddleware, async (req, res) => {
  try {
    const {
      heroTitle,
      heroSubtitle,
      heroDescription,
      heroImage,
      storyTitle,
      storyDescription,
      storyImage,
      philosophyTitle,
      philosophyDescription,
      philosophyImage,
      ctaTitle,
      ctaImage,
      sections,
    } = req.body;

    const updateData = {};

    const fields = [
      'heroTitle',
      'heroSubtitle',
      'heroDescription',
      'heroImage',
      'storyTitle',
      'storyDescription',
      'storyImage',
      'philosophyTitle',
      'philosophyDescription',
      'philosophyImage',
      'ctaTitle',
      'ctaImage',
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (sections !== undefined) {
      if (!Array.isArray(sections)) {
        return res.status(400).json({
          success: false,
          message: 'Sections must be an array.',
        });
      }

      updateData.sections = sections;
    }

    let about = await About.findOne();

    if (!about) {
      about = await About.create(updateData);
    } else {
      about = await About.findByIdAndUpdate(
        about._id,
        { $set: updateData },
        {
          new: true,
          runValidators: true,
        }
      );
    }

    res.status(200).json({
      success: true,
      message: 'About page updated successfully',
      data: about,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
