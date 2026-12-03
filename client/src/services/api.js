import axios from 'axios';
import {
  FALLBACK_PORTFOLIO_PROJECTS,
  FALLBACK_PACKAGES,
  FALLBACK_TESTIMONIALS,
} from '../data/hermanContent';

const api = axios.create({
  baseURL: '/api',
  timeout: 6000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchPortfolioProjects = async (params = {}) => {
  try {
    const { data } = await api.get('/portfolio', { params });
    if (Array.isArray(data?.data) && data.data.length > 0) return data.data;
  } catch {
    // Fallback to local static Herman Photography collection
  }
  let items = [...FALLBACK_PORTFOLIO_PROJECTS];
  if (params.category) items = items.filter((p) => p.category === params.category);
  if (params.featured === 'true') items = items.filter((p) => p.featured);
  return items;
};

export const fetchPortfolioBySlug = async (slug) => {
  try {
    const { data } = await api.get(`/portfolio/${slug}`);
    if (data?.data) return data.data;
  } catch {
    // Fallback below
  }
  return FALLBACK_PORTFOLIO_PROJECTS.find((p) => p.slug === slug) || null;
};

export const fetchInvestmentPackages = async () => {
  try {
    const { data } = await api.get('/packages');
    if (Array.isArray(data?.data) && data.data.length > 0) return data.data;
  } catch {
    // Fallback below
  }
  return FALLBACK_PACKAGES;
};

export const fetchTestimonials = async () => {
  try {
    const { data } = await api.get('/testimonials');
    if (Array.isArray(data?.data) && data.data.length > 0) return data.data;
  } catch {
    // Fallback below
  }
  return FALLBACK_TESTIMONIALS;
};

export const fetchTestimonialBySlug = async (slug) => {
  try {
    const { data } = await api.get(`/testimonials/${slug}`);
    if (data?.data) return data.data;
  } catch {
    // Fallback below
  }
  return FALLBACK_TESTIMONIALS.find((t) => t.slug === slug) || null;
};

export const submitContactInquiry = async (payload) => {
  const { data } = await api.post('/inquiries', payload);
  return data;
};

export default api;
