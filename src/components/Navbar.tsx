import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onAdminClick: () => void;
}

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#offers', label: 'Offers' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ darkMode, setDarkMode, onAdminClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Update active section
      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? darkMode
              ? 'bg-gray-950/95 backdrop-blur-xl shadow-2xl border-b border-pink-900/30'
              : 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-pink-200/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => scrollToSection('#home')}
            >
              <div className="w-11 h-11 rounded-full gradient-primary flex items-center justify-center shadow-lg pulse-glow">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className={`font-playfair font-bold text-lg leading-tight ${
                  scrolled || isOpen
                    ? darkMode ? 'text-white' : 'text-gray-900'
                    : 'text-white'
                }`}>
                  Pallavi Beauty
                </div>
                <div className="text-xs text-pink-400 font-medium tracking-widest uppercase">
                  Parlor
                </div>
              </div>
            </motion.div>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link.href}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => scrollToSection(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                    activeSection === link.href.replace('#', '')
                      ? 'text-white gradient-primary shadow-md'
                      : scrolled
                      ? darkMode
                        ? 'text-gray-300 hover:text-pink-400'
                        : 'text-gray-700 hover:text-pink-600'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Dark Mode Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2.5 rounded-full transition-all duration-300 ${
                  scrolled
                    ? darkMode
                      ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.button>

              {/* Book Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('#booking')}
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 gradient-primary text-white text-sm font-semibold rounded-full shadow-lg hover:shadow-pink-500/40 transition-all duration-300"
              >
                <Sparkles className="w-4 h-4" />
                Book Now
              </motion.button>

              {/* Admin */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={onAdminClick}
                className={`hidden sm:block text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-300 ${
                  scrolled
                    ? darkMode
                      ? 'border-pink-700 text-pink-400 hover:bg-pink-900/30'
                      : 'border-pink-300 text-pink-600 hover:bg-pink-50'
                    : 'border-white/30 text-white/80 hover:bg-white/10'
                }`}
              >
                Admin
              </motion.button>

              {/* Mobile Menu */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2 rounded-full transition-all duration-300 ${
                  scrolled
                    ? darkMode
                      ? 'bg-gray-800 text-white'
                      : 'bg-gray-100 text-gray-700'
                    : 'bg-white/10 text-white'
                }`}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className={`lg:hidden overflow-hidden ${
                darkMode
                  ? 'bg-gray-950/98 border-t border-pink-900/30'
                  : 'bg-white/98 border-t border-pink-100'
              }`}
            >
              <div className="px-4 py-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => scrollToSection(link.href)}
                    className={`w-full text-left px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      activeSection === link.href.replace('#', '')
                        ? 'gradient-primary text-white'
                        : darkMode
                        ? 'text-gray-300 hover:bg-pink-900/20 hover:text-pink-400'
                        : 'text-gray-700 hover:bg-pink-50 hover:text-pink-600'
                    }`}
                  >
                    {link.label}
                  </motion.button>
                ))}
                <div className="pt-4 flex gap-3">
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    onClick={() => { scrollToSection('#booking'); setIsOpen(false); }}
                    className="flex-1 py-3 gradient-primary text-white text-sm font-semibold rounded-xl shadow-lg"
                  >
                    ✨ Book Appointment
                  </motion.button>
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    onClick={() => { onAdminClick(); setIsOpen(false); }}
                    className={`px-4 py-3 text-sm font-medium rounded-xl border transition-all ${
                      darkMode
                        ? 'border-pink-700 text-pink-400'
                        : 'border-pink-300 text-pink-600'
                    }`}
                  >
                    Admin
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
