
const mongoose = require('mongoose');

const homepageSectionSchema = new mongoose.Schema(
  {
    sectionKey: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      default: '',
    },
    subtitle: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: '',
    },
    buttonText: {
      type: String,
      default: '',
    },
    buttonLink: {
      type: String,
      default: '',
    },
    visible: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { _id: true }
);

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
      default:
        'We create timeless interiors that combine elegance, comfort and functionality.',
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

    // Dynamic homepage sections
    sections: {
      type: [homepageSectionSchema],
      default: [],
    },

    heroImage: {
  type: String,
  default: '',
},

primaryButtonLink: {
  type: String,
  default: '/explore',
},

secondaryButtonLink: {
  type: String,
  default: '/contact',
},
  },
  { timestamps: true }
);

module.exports = mongoose.model('Homepage', homepageSchema);
