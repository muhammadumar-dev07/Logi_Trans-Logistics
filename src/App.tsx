import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Fleet } from './pages/Fleet';
import { TrackShipment } from './pages/TrackShipment';
import { BookShipment } from './pages/BookShipment';
import { Contact } from './pages/Contact';

// Scroll to top helper component to run on route changes
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-slate-50/80 font-sans text-slate-700 antialiased selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
        {/* Ambient background blur elements for premium frosted glass effect */}
        <div className="fixed top-[15%] -right-32 w-[45vw] h-[45vw] rounded-full bg-blue-200/25 blur-3xl opacity-60 pointer-events-none z-0" />
        <div className="fixed bottom-[15%] -left-32 w-[45vw] h-[45vw] rounded-full bg-indigo-200/20 blur-3xl opacity-50 pointer-events-none z-0" />
        <div className="fixed top-[60%] right-[15%] w-[30vw] h-[30vw] rounded-full bg-sky-200/20 blur-3xl opacity-40 pointer-events-none z-0" />

        {/* Sticky Global Navigation */}
        <Navbar />

        {/* Primary Page Canvas */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/track" element={<TrackShipment />} />
            <Route path="/book" element={<BookShipment />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback route */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}
