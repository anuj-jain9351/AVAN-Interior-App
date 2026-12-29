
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


    // INTRO SECTION
introEyebrow: {
  type: String,
  default: '01 / WHAT WE DO',
},
introHeading: {
  type: String,
  default: 'Beyond interiors.',
},
introHighlightedHeading: {
  type: String,
  default: 'Into experiences.',
},
introRightLabel: {
  type: String,
  default: 'DESIGN WITHOUT COMPROMISE',
},
introDescriptionOne: {
  type: String,
  default: 'We believe exceptional spaces are not simply designed. They are carefully imagined, shaped and brought to life.',
},
introDescriptionTwo: {
  type: String,
  default: 'From intimate residences to inspiring workplaces, every AVAN project begins with understanding how people live, work and feel.',
},
introButtonText: {
  type: String,
  default: 'DISCOVER OUR APPROACH',
},
introButtonAction: {
  type: String,
  default: '/about',
},

// PHILOSOPHY SECTION
philosophyEyebrow: {
  type: String,
  default: '03 / OUR PHILOSOPHY',
},
philosophyHeading: {
  type: String,
  default: 'Less, but',
},
philosophyHighlightedHeading: {
  type: String,
  default: 'meaningful.',
},
philosophyDescription: {
  type: String,
  default:
    'True luxury is not about adding more. It is about knowing what belongs, what matters and what deserves to stay.',
},
philosophySignature: {
  type: String,
  default: 'AVAN STUDIO',
},
philosophyImage: {
  type: String,
  default:
    'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=90',
},
  },
  { timestamps: true }
);

module.exports = mongoose.model('SpaceHero', spaceHeroSchema);
