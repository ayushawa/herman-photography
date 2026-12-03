import PortfolioProject from '../models/PortfolioProject.js';
import InvestmentPackage from '../models/InvestmentPackage.js';
import Testimonial from '../models/Testimonial.js';
import {
  SEED_PORTFOLIO_PROJECTS,
  SEED_INVESTMENT_PACKAGES,
  SEED_TESTIMONIALS,
} from './seedData.js';
import { connectDB } from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

export const seedIfEmpty = async () => {
  try {
    const [projCount, pkgCount, testCount] = await Promise.all([
      PortfolioProject.countDocuments(),
      InvestmentPackage.countDocuments(),
      Testimonial.countDocuments(),
    ]);

    if (projCount === 0) {
      await PortfolioProject.insertMany(SEED_PORTFOLIO_PROJECTS);
      console.log(`Seeded ${SEED_PORTFOLIO_PROJECTS.length} portfolio projects.`);
    }
    if (pkgCount === 0) {
      await InvestmentPackage.insertMany(SEED_INVESTMENT_PACKAGES);
      console.log(`Seeded ${SEED_INVESTMENT_PACKAGES.length} investment packages.`);
    }
    if (testCount === 0) {
      await Testimonial.insertMany(SEED_TESTIMONIALS);
      console.log(`Seeded ${SEED_TESTIMONIALS.length} testimonials.`);
    }
  } catch (err) {
    console.warn('Skipping auto-seed:', err.message);
  }
};

// Allow standalone CLI execution: npm run seed
if (process.argv[1] && process.argv[1].endsWith('seedDatabase.js')) {
  (async () => {
    const connected = await connectDB();
    if (!connected) {
      console.error('Cannot seed: MongoDB is not connected.');
      process.exit(1);
    }
    await PortfolioProject.deleteMany({});
    await InvestmentPackage.deleteMany({});
    await Testimonial.deleteMany({});
    await PortfolioProject.insertMany(SEED_PORTFOLIO_PROJECTS);
    await InvestmentPackage.insertMany(SEED_INVESTMENT_PACKAGES);
    await Testimonial.insertMany(SEED_TESTIMONIALS);
    console.log(
      `Database seeded: ${SEED_PORTFOLIO_PROJECTS.length} projects, ${SEED_INVESTMENT_PACKAGES.length} packages, ${SEED_TESTIMONIALS.length} testimonials.`
    );
    process.exit(0);
  })();
}
