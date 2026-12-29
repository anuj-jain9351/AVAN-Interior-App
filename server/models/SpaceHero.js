
const mongoose = require('mongoose');

const spaceHeroSchema = new mongoose.Schema(
  {
    backgroundImage: {
      type: String,
      default: '',
    },
    overlayOpacity: {
      type: Number,
      default: 0.48,
      min: 0,
      max: 1,
    },
    eyebrow: {
      type: String,
      default: '— THE ART OF LIVING',
    },
    heading: {
      type: String,
      default: 'Spaces that',
    },
    highlightedHeading: {
      type: String,
      default: 'speak silence.',
    },
    description: {
      type: String,
      default: 'Thoughtfully designed environments where architecture, material and emotion come together.',
    },
    buttonText: {
      type: String,
      default: 'DISCOVER OUR EXPERTISE',
    },
    buttonAction: {
      type: String,
      default: 'scroll',
    },
    bottomLeftText: {
      type: String,
      default: '01 — 06',
    },
    bottomCenterText: {
      type: String,
      default: 'DESIGNED WITH INTENTION',
    },
    bottomRightText: {
      type: String,
      default: 'JAIPUR · INDIA',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SpaceHero', spaceHeroSchema);
