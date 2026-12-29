const mongoose = require('mongoose');

const aboutSectionSchema = new mongoose.Schema(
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

const aboutSchema = new mongoose.Schema(
  {
    heroTitle: {
      type: String,
      default: 'Spaces that speak your story.',
    },
    heroSubtitle: {
      type: String,
      default: 'THE STORY OF AVAN',
    },
    heroDescription: {
      type: String,
      default: '',
    },
    heroImage: {
      type: String,
      default: '',
    },
    storyTitle: {
      type: String,
      default: '',
    },
    storyDescription: {
      type: String,
      default: '',
    },
    storyImage: {
      type: String,
      default: '',
    },
    philosophyTitle: {
      type: String,
      default: '',
    },
    philosophyDescription: {
      type: String,
      default: '',
    },
    philosophyImage: {
      type: String,
      default: '',
    },
    ctaTitle: {
      type: String,
      default: '',
    },
    ctaImage: {
      type: String,
      default: '',
    },
    sections: {
      type: [aboutSectionSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('About', aboutSchema);