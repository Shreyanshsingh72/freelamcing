import { motion } from 'framer-motion';
import { Sparkles, Calendar, Phone, Star, ChevronDown } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

const floatingElements = [
  { icon: '💄', size: 'text-4xl', x: '10%', y: '20%', delay: 0 },
  { icon: '✨', size: 'text-3xl', x: '85%', y: '15%', delay: 0.5 },
  { icon: '💅', size: 'text-3xl', x: '15%', y: '70%', delay: 1 },
  { icon: '🌸', size: 'text-4xl', x: '80%', y: '65%', delay: 1.5 },
  { icon: '👑', size: 'text-3xl', x: '50%', y: '85%', delay: 2 },
  { icon: '💎', size: 'text-2xl', x: '92%', y: '40%', delay: 0.8 },
  { icon: '🌺', size: 'text-3xl', x: '5%', y: '45%', delay: 1.2 },
];

export default function Hero({ darkMode: _ }: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 gradient-hero" />
        {/* Background Image */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/40 to-purple-950/80" />
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Floating Elements */}
      {floatingElements.map((el, i) => (
        <motion.div
          key={i}
          className={`absolute ${el.size} pointer-events-none select-none`}
          style={{ left: el.x, top: el.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ delay: el.delay + 1, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: el.delay }}
          >
            {el.icon}
          </motion.div>
        </motion.div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass border border-white/30 mb-8"
          >
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-white/90 text-sm font-medium tracking-wide">Premium Beauty Services Since 2010</span>
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-4"
          >
            Welcome to{' '}
            <span className="block mt-2 bg-gradient-to-r from-pink-400 via-rose-300 to-yellow-300 bg-clip-text text-transparent">
              Pallavi Beauty
            </span>
            <span className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl">Parlor</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-cormorant text-2xl sm:text-3xl md:text-4xl text-pink-200/90 italic font-light mt-4 mb-3"
          >
            "Enhancing Your Natural Beauty"
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="text-white/70 text-lg sm:text-xl font-light mb-10 max-w-2xl mx-auto"
          >
            Professional Beauty, Hair & Bridal Services — Where Luxury Meets Expertise
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(233,30,140,0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('booking')}
              className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-lg font-semibold rounded-full shadow-2xl shadow-pink-500/40 transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
              <Sparkles className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
              className="flex items-center gap-3 px-8 py-4 glass border border-white/40 text-white text-lg font-semibold rounded-full shadow-xl transition-all duration-300 w-full sm:w-auto justify-center hover:border-pink-400/60"
            >
              <Phone className="w-5 h-5" />
              Contact Us
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg mx-auto"
          >
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '5000+', label: 'Happy Clients' },
              { value: '20+', label: 'Expert Staff' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-transparent bg-gradient-to-r from-pink-300 to-yellow-300 bg-clip-text font-playfair">
                  {stat.value}
                </div>
                <div className="text-white/60 text-xs sm:text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer z-10"
        onClick={() => scrollToSection('about')}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-xs tracking-widest uppercase">Scroll Down</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 80" fill="#fdf8fd" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
