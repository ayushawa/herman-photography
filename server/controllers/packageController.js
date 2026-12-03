import InvestmentPackage from '../models/InvestmentPackage.js';
import { getDbStatus } from '../config/db.js';
import { SEED_INVESTMENT_PACKAGES } from '../utils/seedData.js';

export const getPackages = async (req, res) => {
  try {
    if (getDbStatus()) {
      const pkgs = await InvestmentPackage.find().sort({ sortOrder: 1 });
      return res.json({ success: true, data: pkgs });
    }
    return res.json({ success: true, data: SEED_INVESTMENT_PACKAGES });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to load investment packages.' });
  }
};
