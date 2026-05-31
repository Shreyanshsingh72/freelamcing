import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Clock, Sparkles } from 'lucide-react';
import { services } from '../data/salonData';

interface ServicesProps {
  darkMode: boolean;
}

const categoryImages: Record<string, string> = {
  hair: 'https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=400',
  skincare: 'https://images.pexels.com/photos/12115040/pexels-photo-12115040.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=400',
  makeup: 'https://images.pexels.com/photos/28941551/pexels-photo-28941551.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=400',
  beauty: 'https://images.pexels.com/photos/17056220/pexels-photo-17056220.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=400',
};

const categoryGradients: Record<string, string> = {
  hair: 'from-pink-500 to-purple-600',
  skincare: 'from-rose-400 to-pink-600',
  makeup: 'from-purple-500 to-pink-600',
  beauty: 'from-amber-400 to-rose-500',
};

export default function Services({ darkMode }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<keyof typeof services>('hair');
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  const currentService = services[activeCategory];

  return (
    <section id="services" className={`py-24 px-4 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-fdf8fd to-fde8f3'}`}
      style={!darkMode ? { background: 'linear-gradient(to bottom, #fdf8fd, #fde8f3)' } : {}}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-pink-400' : 'text-pink-500'}`}>
            ✨ Our Services ✨
          </span>
          <h2 className={`font-playfair text-4xl sm:text-5xl font-bold mt-3 mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Beauty Services{' '}
            <span className="text-gradient">Tailored For You</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Discover our comprehensive range of professional beauty services, each designed to pamper and transform you
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {(Object.keys(services) as Array<keyof typeof services>).map((cat) => {
            const svc = services[cat];
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-md ${
                  isActive
                    ? `bg-gradient-to-r ${categoryGradients[cat]} text-white shadow-pink-500/30`
                    : darkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                    : 'bg-white text-gray-700 hover:bg-pink-50 border border-pink-100 hover:border-pink-300'
                }`}
              >
                <span className="text-lg">{svc.icon}</span>
                {svc.title}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Category Banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Category Header Banner */}
            <div className={`relative rounded-3xl overflow-hidden mb-10 h-48 sm:h-60`}>
              <img
                src={categoryImages[activeCategory]}
                alt={currentService.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${categoryGradients[activeCategory]} opacity-80`} />
              <div className="absolute inset-0 flex items-center justify-center text-center p-6">
                <div>
                  <div className="text-5xl mb-3">{currentService.icon}</div>
                  <h3 className="font-playfair text-3xl sm:text-4xl font-bold text-white">
                    {currentService.title}
                  </h3>
                  <p className="text-white/80 mt-2">
                    {currentService.items.length} Services Available
                  </p>
                </div>
              </div>
            </div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentService.items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`group relative p-6 rounded-2xl border transition-all duration-400 cursor-default shine-effect ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 hover:border-pink-600/50 hover:shadow-2xl hover:shadow-pink-900/30'
                      : 'bg-white border-pink-100 hover:border-pink-300 shadow-sm hover:shadow-2xl hover:shadow-pink-200/60'
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${categoryGradients[activeCategory]} flex items-center justify-center mb-4 text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>

                  {/* Content */}
                  <h4 className={`font-semibold text-lg mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {item.name}
                  </h4>
                  <p className={`text-sm leading-relaxed mb-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {item.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`text-2xl font-bold bg-gradient-to-r ${categoryGradients[activeCategory]} bg-clip-text text-transparent font-playfair`}>
                        {item.price}
                      </span>
                      <span className={`text-xs ml-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>onwards</span>
                    </div>
                    <div className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full ${darkMode ? 'bg-gray-700 text-gray-400' : 'bg-pink-50 text-gray-500'}`}>
                      <Clock className="w-3 h-3" />
                      {item.duration}
                    </div>
                  </div>

                  {/* Book Now Hover Button */}
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className={`absolute inset-x-6 bottom-6 opacity-0 group-hover:opacity-100 transition-all duration-300 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${categoryGradients[activeCategory]} shadow-lg flex items-center justify-center gap-2`}
                    onClick={() => {
                      const el = document.getElementById('booking');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <Sparkles className="w-4 h-4" />
                    Book This Service
                  </motion.button>
                  <div className={`h-12 mt-2 transition-all duration-300 ${darkMode ? '' : ''}`} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-14"
        >
          <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Ready to experience our premium beauty services?
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(233,30,140,0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 gradient-primary text-white font-semibold rounded-full shadow-xl text-lg"
          >
            ✨ Book Your Appointment Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
