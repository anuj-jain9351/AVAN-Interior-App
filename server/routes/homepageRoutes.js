
const express = require('express');
const router = express.Router();

const Homepage = require('../models/Homepage');
const authMiddleware = require('../middleware/authMiddleware');

// GET: Homepage Content (Public)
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

// PUT: Update Homepage Content (Admin Only)
router.put('/', authMiddleware, async (req, res) => {
  try {
const {
  subtitle,
  heading,
  description,
  banner,
  primaryButton,
  secondaryButton,
  heroImage,
  primaryButtonLink,
  secondaryButtonLink,
  sections,
} = req.body;

    const updateData = {};

    if (subtitle !== undefined) updateData.subtitle = subtitle;
    if (heading !== undefined) updateData.heading = heading;
    if (description !== undefined) updateData.description = description;
    if (banner !== undefined) updateData.banner = banner;
    if (primaryButton !== undefined) updateData.primaryButton = primaryButton;
    if (secondaryButton !== undefined) updateData.secondaryButton = secondaryButton;
    if (primaryButton !== undefined) updateData.primaryButton = primaryButton;
if (secondaryButton !== undefined) updateData.secondaryButton = secondaryButton;


if (heroImage !== undefined) updateData.heroImage = heroImage;

if (primaryButtonLink !== undefined) {
  updateData.primaryButtonLink = primaryButtonLink;
}

if (secondaryButtonLink !== undefined) {
  updateData.secondaryButtonLink = secondaryButtonLink;
}
    if (sections !== undefined) {
      if (!Array.isArray(sections)) {
        return res.status(400).json({
          success: false,
          message: 'Sections must be an array.',
        });
      }

      updateData.sections = sections;
    }

    let homepage = await Homepage.findOne();

    if (!homepage) {
      homepage = await Homepage.create(updateData);
    } else {
      homepage = await Homepage.findByIdAndUpdate(
        homepage._id,
        { $set: updateData },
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