import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import SpecialOffers from './components/SpecialOffers';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import StatsCounter from './components/StatsCounter';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#0d0517';
      document.body.style.color = '#f0e6ff';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#fdf8fd';
      document.body.style.color = '#1a1a2e';
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gray-950 text-white' : 'bg-[#fdf8fd] text-gray-900'}`}>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {/* Main Content */}
      {!isLoading && (
        <>
          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            onAdminClick={() => setShowAdmin(true)}
          />

          <main>
            <Hero darkMode={darkMode} />
            <About darkMode={darkMode} />
            <StatsCounter darkMode={darkMode} />
            <Services darkMode={darkMode} />
            <Gallery darkMode={darkMode} />
            <WhyChooseUs darkMode={darkMode} />
            <SpecialOffers darkMode={darkMode} />
            <BookingForm darkMode={darkMode} />
            <Testimonials darkMode={darkMode} />
            <Contact darkMode={darkMode} />
          </main>

          <Footer darkMode={darkMode} />
          <FloatingButtons />

          {/* Admin Dashboard Modal */}
          <AnimatePresence>
            {showAdmin && (
              <AdminDashboard
                darkMode={darkMode}
                onClose={() => setShowAdmin(false)}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
