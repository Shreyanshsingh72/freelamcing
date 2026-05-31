import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ChevronUp, Calendar } from 'lucide-react';

export default function FloatingButtons() {
  const [showScroll, setShowScroll] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      {/* Scroll to top */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollTop}
            className="w-11 h-11 gradient-primary rounded-full flex items-center justify-center shadow-xl shadow-pink-500/30 text-white"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Book Appointment */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
        className="hidden sm:flex items-center gap-2 px-4 py-3 gradient-primary text-white text-sm font-semibold rounded-full shadow-xl shadow-pink-500/30"
      >
        <Calendar className="w-4 h-4" />
        Book Now
      </motion.button>

      {/* WhatsApp Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring' }}
        className="relative"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="absolute right-16 top-1/2 -translate-y-1/2 bg-green-500 text-white text-xs font-medium px-3 py-2 rounded-xl whitespace-nowrap shadow-lg"
            >
              💬 Chat with us!
              <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-8 border-transparent border-l-green-500" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.a
          href="https://wa.me/919876543210?text=Hi%20Pallavi%20Beauty%20Parlor%2C%20I%20would%20like%20to%20book%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          animate={{ 
            boxShadow: ['0 4px 20px rgba(37,211,102,0.4)', '0 4px 40px rgba(37,211,102,0.7)', '0 4px 20px rgba(37,211,102,0.4)']
          }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-2xl"
        >
          <MessageCircle className="w-7 h-7 text-white fill-white" />
        </motion.a>

        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full bg-green-500/30 animate-ping pointer-events-none" />
      </motion.div>
    </div>
  );
}
