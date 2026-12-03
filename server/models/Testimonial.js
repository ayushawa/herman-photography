import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    coupleName: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    legacyPath: { type: String, default: '' },
    headline: { type: String, default: '' },
    review: { type: String, required: true },
    paragraphs: [{ type: String }],
    location: { type: String, default: '' },
    author: { type: String, default: 'Herman Sham' },
    publishedDate: { type: String, default: '' },
    coverImage: { type: String, required: true },
    featured: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Testimonial', testimonialSchema);
