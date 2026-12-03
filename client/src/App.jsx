import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import InvestmentsPage from './pages/InvestmentsPage';
import PortfolioOverviewPage from './pages/PortfolioOverviewPage';
import WeddingsPortfolioPage from './pages/WeddingsPortfolioPage';
import EngagementPortfolioPage from './pages/EngagementPortfolioPage';
import DestinationPortfolioPage from './pages/DestinationPortfolioPage';
import WeddingStoryPage from './pages/WeddingStoryPage';
import KindWordsPage from './pages/KindWordsPage';
import SearchPage from './pages/SearchPage';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />

          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/investments-top" element={<InvestmentsPage />} />
          <Route path="/investments" element={<Navigate to="/investments-top" replace />} />

          <Route path="/portfolio" element={<PortfolioOverviewPage />} />
          <Route path="/wedding-photography-portfolio" element={<PortfolioOverviewPage />} />

          <Route path="/weddings-portfolio" element={<WeddingsPortfolioPage defaultTab="all" />} />
          <Route path="/wedding-portfolio" element={<WeddingsPortfolioPage defaultTab="curated" />} />
          <Route path="/wedding-portfolio-gallery" element={<WeddingsPortfolioPage defaultTab="curated" />} />
          <Route path="/wedding-gallery" element={<WeddingsPortfolioPage defaultTab="gallery" />} />
          <Route path="/wedding-gallery/:slug" element={<WeddingsPortfolioPage defaultTab="gallery" />} />

          <Route path="/engagement-portfolio" element={<EngagementPortfolioPage defaultTab="featured" />} />
          <Route path="/engagement-portfolio-gallery" element={<EngagementPortfolioPage defaultTab="gallery" />} />

          <Route path="/destination-weddings-portfolio" element={<DestinationPortfolioPage />} />

          <Route path="/stories/:slug" element={<WeddingStoryPage />} />

          <Route path="/kind-words-1" element={<KindWordsPage />} />
          <Route path="/kind-words-1/:slug" element={<KindWordsPage />} />
          <Route path="/kind-words" element={<Navigate to="/kind-words-1" replace />} />

          <Route path="/search" element={<SearchPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
