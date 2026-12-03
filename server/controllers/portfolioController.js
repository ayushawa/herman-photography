import PortfolioProject from '../models/PortfolioProject.js';
import { getDbStatus } from '../config/db.js';
import { SEED_PORTFOLIO_PROJECTS } from '../utils/seedData.js';

export const getProjects = async (req, res) => {
  const { category, featured, q } = req.query;
  try {
    if (getDbStatus()) {
      const filter = {};
      if (category) filter.category = category;
      if (featured === 'true') filter.featured = true;
      if (q) {
        const regex = new RegExp(q, 'i');
        filter.$or = [
          { title: regex },
          { coupleNames: regex },
          { location: regex },
          { description: regex },
        ];
      }
      const projects = await PortfolioProject.find(filter).sort({ sortOrder: 1 });
      return res.json({ success: true, data: projects });
    }

    let items = [...SEED_PORTFOLIO_PROJECTS];
    if (category) items = items.filter((p) => p.category === category);
    if (featured === 'true') items = items.filter((p) => p.featured);
    if (q) {
      const lq = q.toLowerCase();
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(lq) ||
          p.coupleNames.toLowerCase().includes(lq) ||
          p.location.toLowerCase().includes(lq) ||
          p.description.toLowerCase().includes(lq)
      );
    }
    return res.json({ success: true, data: items });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch portfolio projects.' });
  }
};

export const getProjectBySlug = async (req, res) => {
  const { slug } = req.params;
  try {
    if (getDbStatus()) {
      const project = await PortfolioProject.findOne({ slug });
      if (!project) {
        return res.status(404).json({ success: false, message: 'Story not found.' });
      }
      return res.json({ success: true, data: project });
    }
    const project = SEED_PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Story not found.' });
    }
    return res.json({ success: true, data: project });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch story.' });
  }
};
