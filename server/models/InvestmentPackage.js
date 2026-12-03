import mongoose from 'mongoose';

const investmentPackageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['toronto-wedding', 'destination-wedding', 'engagement'],
    },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    currency: { type: String, default: 'CAD' },
    priceLabel: { type: String, required: true },
    features: [{ type: String }],
    coverImage: { type: String, required: true },
    ctaLabel: { type: String, required: true },
    ctaLink: { type: String, required: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('InvestmentPackage', investmentPackageSchema);
