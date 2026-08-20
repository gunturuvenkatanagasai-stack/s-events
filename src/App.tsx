import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { WishlistProvider as WishlistCtxProvider } from './context/WishlistContext';
import { BookingProvider } from './context/BookingContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { StickyActionBar } from './components/layout/StickyActionBar';
import { CookieConsent } from './components/layout/CookieConsent';
import { LuxuryLoader } from './components/ui/LuxuryLoader';
import { GlobalSearchModal } from './components/modals/GlobalSearchModal';
import { SmartEventFinderModal } from './components/modals/SmartEventFinderModal';
import { FAQAssistantModal } from './components/modals/FAQAssistantModal';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Venues } from './pages/Venues';
import { Services } from './pages/Services';
import { Catering } from './pages/Catering';
import { Decoration } from './pages/Decoration';
import { Gallery } from './pages/Gallery';
import { VideoGallery } from './pages/VideoGallery';
import { Packages } from './pages/Packages';
import { Branches } from './pages/Branches';
import { Planner } from './pages/Planner';
import { Calculators } from './pages/Calculators';
import { FAQPage } from './pages/FAQPage';
import { Contact } from './pages/Contact';
import { BookEvent } from './pages/BookEvent';
import { Dashboard } from './pages/Dashboard';
import { NotFound } from './pages/NotFound';

// ScrollToTop Helper
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSmartFinderOpen, setIsSmartFinderOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <WishlistCtxProvider>
          <BookingProvider>
            
            {/* Initial Luxury Shimmer Loader */}
            {isLoading ? (
              <LuxuryLoader onComplete={() => setIsLoading(false)} />
            ) : (
              <Router>
                <ScrollToTop />
                <div className="min-h-screen flex flex-col bg-obsidian-950 text-ivory-100 font-sans selection:bg-gold-500 selection:text-obsidian-900">
                  
                  {/* Glassmorphic Navbar */}
                  <Navbar 
                    onOpenSearch={() => setIsSearchOpen(true)}
                    onOpenSmartFinder={() => setIsSmartFinderOpen(true)}
                  />

                  {/* Main Page Routing */}
                  <main className="flex-1">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/venues" element={<Venues />} />
                      <Route path="/venues/:id" element={<Venues />} />
                      <Route path="/services" element={<Services />} />
                      <Route path="/catering" element={<Catering />} />
                      <Route path="/decoration" element={<Decoration />} />
                      <Route path="/gallery" element={<Gallery />} />
                      <Route path="/videos" element={<VideoGallery />} />
                      <Route path="/packages" element={<Packages />} />
                      <Route path="/branches" element={<Branches />} />
                      <Route path="/planner" element={<Planner />} />
                      <Route path="/calculators" element={<Calculators />} />
                      <Route path="/faq" element={<FAQPage />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/book" element={<BookEvent />} />
                      <Route path="/booking" element={<BookEvent />} />
                      <Route path="/wishlist" element={<Dashboard />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>

                  {/* Footer */}
                  <Footer />

                  {/* Mobile Sticky Quick Action Bar */}
                  <StickyActionBar />

                  {/* Local Storage Cookie Consent Notice */}
                  <CookieConsent />

                  {/* Global Search Modal */}
                  <GlobalSearchModal 
                    isOpen={isSearchOpen}
                    onClose={() => setIsSearchOpen(false)}
                  />

                  {/* Smart Event Finder Modal */}
                  <SmartEventFinderModal
                    isOpen={isSmartFinderOpen}
                    onClose={() => setIsSmartFinderOpen(false)}
                  />

                </div>
              </Router>
            )}

          </BookingProvider>
        </WishlistCtxProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
