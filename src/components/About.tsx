import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Users, Heart, Sparkles, Shield, Clock } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const features = [
  { icon: Award, title: '10+ Years Experience', desc: 'Decade of excellence in beauty and styling services', color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-950/30' },
  { icon: Users, title: 'Expert Professionals', desc: 'Certified and trained beauty experts at your service', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-950/30' },
  { icon: Shield, title: 'Hygiene Standards', desc: 'Premium hygiene protocols for your safety and comfort', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-950/30' },
  { icon: Heart, title: '5000+ Happy Clients', desc: 'Trusted by thousands of satisfied customers', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/30' },
  { icon: Sparkles, title: 'Premium Products', desc: 'Only the best quality beauty products used', color: 'text-pink-600', bg: 'bg-pink-50 dark:bg-pink-950/30' },
  { icon: Clock, title: 'Flexible Timings', desc: 'Open 7 days a week from 9 AM to 8 PM', color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-950/30' },
];

export default function About({ darkMode }: AboutProps) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [imgRef, imgInView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className={`py-24 px-4 ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-pink-400' : 'text-pink-500'}`}>
            ✨ About Us ✨
          </span>
          <h2 className={`font-playfair text-4xl sm:text-5xl font-bold mt-3 mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Welcome to{' '}
            <span className="text-gradient">Pallavi Beauty Parlor</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Your premier destination for luxury beauty treatments, where every visit is a transformative experience designed to make you feel your most beautiful self.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Images */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -60 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="rounded-3xl overflow-hidden shadow-2xl h-56"
                >
                  <img
                    src="https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=400&w=400"
                    alt="Salon Interior"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="rounded-3xl overflow-hidden shadow-2xl h-44"
                >
                  <img
                    src="https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=300&w=400"
                    alt="Beauty Treatment"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
              <div className="space-y-4 mt-8">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="rounded-3xl overflow-hidden shadow-2xl h-44"
                >
                  <img
                    src="https://images.pexels.com/photos/28941551/pexels-photo-28941551.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=300&w=400"
                    alt="Bridal Makeup"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="rounded-3xl overflow-hidden shadow-2xl h-56"
                >
                  <img
                    src="https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=400&w=400"
                    alt="Hair Treatment"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-2xl border border-white/30 shadow-2xl text-center"
            >
              <div className="text-2xl font-bold text-gradient font-playfair">10+ Years</div>
              <div className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>of Beauty Excellence</div>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className={`font-playfair text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              A Legacy of Beauty & Excellence
            </h3>
            <p className={`text-base leading-relaxed mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Founded with a passion for enhancing natural beauty, Pallavi Beauty Parlor has grown into one of the most trusted names in the beauty industry. Our founder, Pallavi Ji, envisioned a salon where every client walks out feeling like royalty.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              We specialize in a comprehensive range of beauty services — from stunning bridal makeovers to everyday hair care, skincare treatments, and nail artistry. Our team of certified professionals is dedicated to providing personalized services that complement your unique beauty.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🏆', text: 'Award Winning Salon' },
                { emoji: '🌿', text: '100% Natural Products' },
                { emoji: '💆', text: 'Relaxing Atmosphere' },
                { emoji: '✨', text: 'Personalized Service' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={imgInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className={`flex items-center gap-3 p-3 rounded-xl ${darkMode ? 'bg-gray-900' : 'bg-pink-50'} border ${darkMode ? 'border-pink-900/30' : 'border-pink-100'}`}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`p-6 rounded-2xl border transition-all duration-300 ${
                darkMode
                  ? 'bg-gray-900 border-gray-800 hover:border-pink-800/50'
                  : 'bg-white border-pink-100 hover:border-pink-300 shadow-sm hover:shadow-xl'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl ${feature.bg} flex items-center justify-center mb-4`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h4 className={`font-semibold text-base mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {feature.title}
              </h4>
              <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
