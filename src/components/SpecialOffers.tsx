import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, Sparkles, Tag } from 'lucide-react';
import { specialOffers } from '../data/salonData';

interface SpecialOffersProps {
  darkMode: boolean;
}

export default function SpecialOffers({ darkMode }: SpecialOffersProps) {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="offers" className={`py-24 px-4 ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-pink-400' : 'text-pink-500'}`}>
            ✨ Special Offers ✨
          </span>
          <h2 className={`font-playfair text-4xl sm:text-5xl font-bold mt-3 mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Exclusive{' '}
            <span className="text-gradient">Beauty Packages</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Indulge in our specially curated beauty packages designed to offer maximum value and luxury
          </p>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialOffers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group"
            >
              {/* Badge */}
              <div className={`absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full text-white text-xs font-bold bg-gradient-to-r ${offer.color} shadow-lg whitespace-nowrap`}>
                {offer.badge}
              </div>

              <div className={`relative h-full rounded-3xl overflow-hidden border transition-all duration-400 ${
                darkMode
                  ? 'bg-gray-900 border-gray-700 hover:border-pink-700/50 hover:shadow-2xl hover:shadow-pink-900/30'
                  : 'bg-white border-pink-100 hover:border-pink-300 hover:shadow-2xl hover:shadow-pink-200/50'
              }`}>
                {/* Header */}
                <div className={`relative bg-gradient-to-br ${offer.color} p-6 text-white`}>
                  <div className="text-4xl mb-3">{offer.icon}</div>
                  <h3 className="font-playfair text-xl font-bold mb-1">{offer.title}</h3>
                  <p className="text-white/80 text-sm">{offer.subtitle}</p>

                  {/* Decorative circles */}
                  <div className="absolute top-2 right-2 w-16 h-16 bg-white/10 rounded-full" />
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/5 rounded-full" />
                </div>

                {/* Pricing */}
                <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-800' : 'border-pink-50'}`}>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-bold font-playfair bg-gradient-to-r ${offer.color} bg-clip-text text-transparent`}>
                      {offer.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-sm line-through ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      {offer.originalPrice}
                    </span>
                    <span className="px-2 py-0.5 bg-green-500/15 text-green-500 text-xs font-bold rounded-full">
                      {offer.discount}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="p-6 space-y-2.5">
                  {offer.features.map((feature, fi) => (
                    <motion.div
                      key={fi}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.1 + fi * 0.05 }}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA */}
                <div className="px-6 pb-6">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                    className={`w-full py-3 rounded-xl text-white font-semibold text-sm bg-gradient-to-r ${offer.color} shadow-lg transition-all duration-300 flex items-center justify-center gap-2`}
                  >
                    <Tag className="w-4 h-4" />
                    Claim This Offer
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className={`mt-12 p-6 rounded-2xl text-center ${
            darkMode
              ? 'bg-gray-900 border border-gray-800'
              : 'bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-100'
          }`}
        >
          <Sparkles className={`w-6 h-6 mx-auto mb-3 ${darkMode ? 'text-pink-400' : 'text-pink-500'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Custom Packages Available!
            </span>{' '}
            Contact us to create a personalized beauty package tailored specifically for your needs.
            All offers valid until end of season. T&C apply.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
