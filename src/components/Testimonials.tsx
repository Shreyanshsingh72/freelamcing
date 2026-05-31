import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../data/salonData';

interface TestimonialsProps {
  darkMode: boolean;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          className={`w-4 h-4 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials({ darkMode }: TestimonialsProps) {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [autoPlay]);

  const prev = () => {
    setAutoPlay(false);
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setAutoPlay(false);
    setCurrent(prev => (prev + 1) % testimonials.length);
  };

  const getVisible = () => {
    const indices = [];
    for (let i = -1; i <= 1; i++) {
      indices.push((current + i + testimonials.length) % testimonials.length);
    }
    return indices;
  };

  return (
    <section id="testimonials" className={`py-24 px-4 overflow-hidden ${
      darkMode ? 'bg-gray-900' : ''
    }`}
    style={!darkMode ? { background: 'linear-gradient(135deg, #fdf8fd 0%, #fde8f3 50%, #f3e5f5 100%)' } : {}}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-pink-400' : 'text-pink-500'}`}>
            ✨ Client Reviews ✨
          </span>
          <h2 className={`font-playfair text-4xl sm:text-5xl font-bold mt-3 mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            What Our{' '}
            <span className="text-gradient">Clients Say</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Real stories from our beautiful clients who trust us with their beauty
          </p>

          {/* Overall Rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(s => (
                <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className={`font-bold text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>4.9</span>
            <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>from 500+ reviews</span>
          </div>
        </motion.div>

        {/* Desktop: 3-card carousel */}
        <div className="hidden md:block">
          <div className="relative">
            <div className="grid grid-cols-3 gap-6 mb-10">
              {getVisible().map((idx, position) => {
                const t = testimonials[idx];
                const isCenter = position === 1;
                return (
                  <motion.div
                    key={t.id}
                    animate={{
                      scale: isCenter ? 1 : 0.92,
                      opacity: isCenter ? 1 : 0.7,
                    }}
                    transition={{ duration: 0.4 }}
                    className={`testimonial-card rounded-3xl p-6 border transition-all duration-400 ${
                      darkMode
                        ? isCenter
                          ? 'bg-gray-800 border-pink-600/40 shadow-2xl shadow-pink-900/30'
                          : 'bg-gray-850 border-gray-700'
                        : isCenter
                        ? 'bg-white border-pink-200 shadow-2xl shadow-pink-200/50'
                        : 'bg-white/70 border-pink-100'
                    }`}
                    style={darkMode ? { background: isCenter ? '#1e1030' : '#160920' } : {}}
                  >
                    {/* Quote Icon */}
                    <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center mb-4">
                      <Quote className="w-5 h-5 text-white" />
                    </div>

                    {/* Review */}
                    <p className={`text-sm leading-relaxed mb-6 italic ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      "{t.review}"
                    </p>

                    {/* Stars */}
                    <StarRating rating={t.rating} />

                    {/* Author */}
                    <div className="flex items-center gap-3 mt-4">
                      <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-pink-300 flex-shrink-0">
                        <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{t.name}</p>
                        <p className={`text-xs ${darkMode ? 'text-pink-400' : 'text-pink-500'}`}>{t.role} · {t.date}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prev}
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                  darkMode
                    ? 'border-pink-700 text-pink-400 hover:bg-pink-900/30'
                    : 'border-pink-300 text-pink-500 hover:bg-pink-50'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => { setAutoPlay(false); setCurrent(i); }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-8 gradient-primary'
                        : darkMode ? 'w-2 bg-gray-700' : 'w-2 bg-pink-200'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={next}
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                  darkMode
                    ? 'border-pink-700 text-pink-400 hover:bg-pink-900/30'
                    : 'border-pink-300 text-pink-500 hover:bg-pink-50'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile: Single card carousel */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className={`rounded-3xl p-6 border ${
                darkMode
                  ? 'bg-gray-800 border-pink-600/30'
                  : 'bg-white border-pink-200 shadow-xl'
              }`}
            >
              <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 text-white" />
              </div>
              <p className={`text-sm leading-relaxed mb-6 italic ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                "{testimonials[current].review}"
              </p>
              <StarRating rating={testimonials[current].rating} />
              <div className="flex items-center gap-3 mt-4">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-pink-300 flex-shrink-0">
                  <img src={testimonials[current].image} alt={testimonials[current].name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{testimonials[current].name}</p>
                  <p className={`text-xs ${darkMode ? 'text-pink-400' : 'text-pink-500'}`}>{testimonials[current].role} · {testimonials[current].date}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button onClick={prev} className={`w-10 h-10 rounded-full border flex items-center justify-center ${darkMode ? 'border-gray-700 text-gray-400' : 'border-pink-200 text-pink-500'}`}>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => { setAutoPlay(false); setCurrent(i); }}
                  className={`h-2 rounded-full transition-all ${i === current ? 'w-6 gradient-primary' : 'w-2 bg-pink-200'}`}
                />
              ))}
            </div>
            <button onClick={next} className={`w-10 h-10 rounded-full border flex items-center justify-center ${darkMode ? 'border-gray-700 text-gray-400' : 'border-pink-200 text-pink-500'}`}>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
