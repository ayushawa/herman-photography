import Testimonial from '../models/Testimonial.js';
import { getDbStatus } from '../config/db.js';
import { SEED_TESTIMONIALS } from '../utils/seedData.js';

export const getTestimonials = async (req, res) => {
  try {
    if (getDbStatus()) {
      const items = await Testimonial.find().sort({ sortOrder: 1 });
      return res.json({ success: true, data: items });
    }
    return res.json({ success: true, data: SEED_TESTIMONIALS });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to load testimonials.' });
  }
};

export const getTestimonialBySlug = async (req, res) => {
  const { slug } = req.params;
  try {
    if (getDbStatus()) {
      const item = await Testimonial.findOne({ slug });
      if (!item) return res.status(404).json({ success: false, message: 'Testimonial not found.' });
      return res.json({ success: true, data: item });
    }
    const item = SEED_TESTIMONIALS.find((t) => t.slug === slug);
    if (!item) return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    return res.json({ success: true, data: item });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to load testimonial.' });
  }
};
