import mongoose from 'mongoose';

const portfolioProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    coupleNames: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['weddings', 'engagement', 'destination'],
    },
    location: { type: String, required: true, trim: true },
    badge: { type: String, default: '' },
    excerpt: { type: String, default: '' },
    description: { type: String, required: true },
    storySections: [
      {
        heading: String,
        body: String,
      },
    ],
    details: {
      photographer: { type: String, default: 'Herman Photography (HerMan S)' },
      location: String,
      collection: String,
      style: { type: String, default: 'Candid, Contemporary & Documentary' },
      coverage: String,
    },
    coverImage: { type: String, required: true },
    bannerImage: { type: String, default: '' },
    galleryImages: [
      {
        url: { type: String, required: true },
        caption: { type: String, default: '' },
        alt: { type: String, default: '' },
      },
    ],
    featured: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('PortfolioProject', portfolioProjectSchema);
