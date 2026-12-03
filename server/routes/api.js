import express from 'express';
import rateLimit from 'express-rate-limit';
import { body } from 'express-validator';
import { createInquiry, getInquiries } from '../controllers/inquiryController.js';
import { getProjects, getProjectBySlug } from '../controllers/portfolioController.js';
import { getPackages } from '../controllers/packageController.js';
import { getTestimonials, getTestimonialBySlug } from '../controllers/testimonialController.js';
import { getDbStatus } from '../config/db.js';

const router = express.Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many inquiries submitted from this IP. Please try again shortly or call 647-300-0315.',
  },
});

const inquiryValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 120 }),
  body('email').trim().isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
  body('phone').optional({ checkFalsy: true }).trim().isLength({ max: 40 }),
  body('weddingDate').optional({ checkFalsy: true }).trim().isLength({ max: 60 }),
  body('location').optional({ checkFalsy: true }).trim().isLength({ max: 200 }),
  body('eventType').optional({ checkFalsy: true }).trim().isLength({ max: 100 }),
  body('packageInterest').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 5000 }),
];

router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'Herman Photography API',
    database: getDbStatus() ? 'connected' : 'fallback',
    timestamp: new Date().toISOString(),
  });
});

router.get('/portfolio', getProjects);
router.get('/portfolio/:slug', getProjectBySlug);
router.get('/packages', getPackages);
router.get('/testimonials', getTestimonials);
router.get('/testimonials/:slug', getTestimonialBySlug);

router.post('/inquiries', inquiryLimiter, inquiryValidation, createInquiry);
router.get('/inquiries', getInquiries);

export default router;
