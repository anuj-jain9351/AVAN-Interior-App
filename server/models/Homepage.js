
const mongoose = require('mongoose');

const homepageSchema = new mongoose.Schema(
  {
    subtitle: {
      type: String,
      default: 'AVAN INTERIORS',
    },
    heading: {
      type: String,
      default: 'Designing Spaces, Defining Lifestyles',
    },
    description: {
      type: String,
      default: 'We create timeless interiors that combine elegance, comfort and functionality.',
    },
    banner: {
      type: String,
      default: 'Where Luxury Meets Living',
    },
    primaryButton: {
      type: String,
      default: 'Explore Projects',
    },
    secondaryButton: {
      type: String,
      default: 'Contact Us',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Homepage', homepageSchema);
