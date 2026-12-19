import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLenis } from './hooks/useLenis';
import { useReveals } from './hooks/useReveals';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { LightboxModal } from './components/LightboxModal';
import { ScrollToTop } from './components/ScrollToTop';
import { BackgroundSprinkles } from './components/BackgroundSprinkles';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PhotographyOverviewPage } from './pages/PhotographyOverviewPage';
import { WeddingPhotographyPage } from './pages/WeddingPhotographyPage';
import { PreWeddingPage } from './pages/PreWeddingPage';
import { PortraitsPage } from './pages/PortraitsPage';
import { MaternityPage } from './pages/MaternityPage';
import { NewbornPage } from './pages/NewbornPage';
import { FamilyPage } from './pages/FamilyPage';
import { EventsPage } from './pages/EventsPage';
import { FashionPage } from './pages/FashionPage';
import { ProductsPage } from './pages/ProductsPage';
import { FilmsPage } from './pages/FilmsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProcessPage } from './pages/ProcessPage';
import { ContactPage } from './pages/ContactPage';

import { PortfolioItem, ServicePackage } from './types';
import { STUDIO_CONTENT } from './content';

export function App() {
  // Initialize Lenis smooth scroll engine
  useLenis();

  // Initialize Viewport Reveals Observer (reveals.md)
  useReveals();

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(null);
  const [activeLightboxItem, setActiveLightboxItem] = useState<PortfolioItem | null>(null);

  const handleOpenBooking = () => {
    setSelectedPackage(null);
    setIsBookingOpen(true);
  };

  const handleOpenLightbox = (itemId: string) => {
    const found = STUDIO_CONTENT.portfolio.find((p) => p.id === itemId);
    if (found) {
      setActiveLightboxItem(found);
    }
  };

  return (
    <Router>
      <ScrollToTop />
      {/* Background Ambient Champagne & Stardust Sprinkles */}
      <BackgroundSprinkles />

      <div className="relative z-10 min-h-screen bg-[#0c0d0e] text-[#e5e5e7] selection:bg-[#e4d5b7]/20 selection:text-[#e4d5b7]">
        {/* ONE Reusable Global Header across all routes */}
        <Header onOpenBooking={handleOpenBooking} />

        {/* Multi-Page Routes Engine */}
        <main className="min-h-[70vh]">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenBooking={handleOpenBooking}
                  onOpenLightbox={handleOpenLightbox}
                />
              }
            />
            <Route path="/about" element={<AboutPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography" element={<PhotographyOverviewPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/weddings" element={<WeddingPhotographyPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/pre-wedding" element={<PreWeddingPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/portraits" element={<PortraitsPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/maternity" element={<MaternityPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/newborn" element={<NewbornPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/family" element={<FamilyPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/events" element={<EventsPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/fashion" element={<FashionPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/photography/products" element={<ProductsPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/films" element={<FilmsPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/portfolio" element={<PortfolioPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/process" element={<ProcessPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/contact" element={<ContactPage onOpenBooking={handleOpenBooking} />} />
            <Route path="*" element={<HomePage onOpenBooking={handleOpenBooking} onOpenLightbox={handleOpenLightbox} />} />
          </Routes>
        </main>

        {/* ONE Reusable Global Footer across all routes */}
        <Footer onNavigate={() => {}} />

        {/* Global Commission Booking Modal */}
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          selectedPackage={selectedPackage}
        />

        {/* Global Lightbox Gallery Modal */}
        <LightboxModal
          item={activeLightboxItem}
          itemsList={STUDIO_CONTENT.portfolio}
          onClose={() => setActiveLightboxItem(null)}
          onNavigate={(item) => setActiveLightboxItem(item)}
        />
      </div>
    </Router>
  );
}

export default App;
