import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { TravelProvider } from './context/TravelContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { ScrollProgressBar } from './components/ScrollProgressBar.tsx';
import { TravelAssistantWidget } from './components/TravelAssistantWidget.tsx';
import { CommandPalette } from './components/CommandPalette.tsx';
import { AtelierDock } from './components/AtelierDock.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ExplorePage } from './pages/ExplorePage.tsx';
import { DestinationDetailPage } from './pages/DestinationDetailPage.tsx';
import { ComparePage } from './pages/ComparePage.tsx';
import { TripWizardPage } from './pages/TripWizardPage.tsx';
import { ItineraryResultsPage } from './pages/ItineraryResultsPage.tsx';
import { ItineraryDashboardPage } from './pages/ItineraryDashboardPage.tsx';
import { InspirationPage } from './pages/InspirationPage.tsx';
import { UserDashboardPage } from './pages/UserDashboardPage.tsx';
import { ProfilePage } from './pages/ProfilePage.tsx';
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './pages/InfoPages.tsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TravelProvider>
        <ScrollToTop />
        <ScrollProgressBar />
        <div className="min-h-screen flex flex-col bg-[#FAF7F2] dark:bg-[#070C18] text-[#121A2C] dark:text-[#F5F0E6] transition-colors">
          <Navbar />

          <main className="flex-1">
            <Routes>
              {/* 1. Home */}
              <Route path="/" element={<HomePage />} />
              {/* 2. Explore Destinations */}
              <Route path="/explore" element={<ExplorePage mode="explore" />} />
              {/* 3. Destination Details */}
              <Route path="/destinations/:code" element={<DestinationDetailPage />} />
              {/* 4. Side-by-Side Destination Comparison Studio */}
              <Route path="/compare" element={<ComparePage />} />
              {/* 5. Multi-Country Trip Planner */}
              <Route path="/planner" element={<ExplorePage mode="planner" />} />
              {/* 6. Trip Configuration Wizard (7-step) */}
              <Route path="/wizard" element={<TripWizardPage />} />
              {/* 7. Itinerary Results */}
              <Route path="/results/:id" element={<ItineraryResultsPage />} />
              {/* 8. Interactive Trip Dashboard */}
              <Route path="/itinerary/:id" element={<ItineraryDashboardPage />} />
              {/* 9. Travel Inspiration & 12-Month Seasonal Calendar */}
              <Route path="/inspiration" element={<InspirationPage />} />
              {/* 10. User Dashboard */}
              <Route path="/dashboard" element={<UserDashboardPage mode="dashboard" />} />
              {/* 11. Saved Trips */}
              <Route path="/saved" element={<UserDashboardPage mode="saved" />} />
              {/* 12. Favorite Destinations */}
              <Route path="/favorites" element={<UserDashboardPage mode="favorites" />} />
              {/* 13. User Profile */}
              <Route path="/profile" element={<ProfilePage />} />
              {/* 14–17. Company & Legal */}
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />
          <AtelierDock />
          <CommandPalette />
          <TravelAssistantWidget />
        </div>
      </TravelProvider>
    </MotionConfig>
  );
}
