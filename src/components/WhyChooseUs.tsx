import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface WhyChooseUsProps {
  darkMode: boolean;
}

const reasons = [
  {
    icon: '👑',
    title: 'Luxury Experience',
    description: 'Every visit is crafted to be a luxurious, relaxing, and unforgettable experience from start to finish.',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    icon: '🎓',
    title: 'Certified Experts',
    description: 'Our beauty professionals are fully certified, trained, and experienced with the latest techniques.',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    icon: '🌿',
    title: 'Premium Products',
    description: 'We use only internationally certified, skin-safe, and premium quality beauty products.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: '💍',
    title: 'Bridal Specialists',
    description: 'We specialize in creating dream bridal looks — traditional, fusion, and modern styles.',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    icon: '🕐',
    title: 'On-Time Service',
    description: 'We respect your time with punctual service delivery and well-managed appointment scheduling.',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    icon: '💰',
    title: 'Best Value',
    description: 'Premium quality beauty services at competitive, transparent prices with no hidden charges.',
    gradient: 'from-pink-600 to-purple-700',
  },
];

export default function WhyChooseUs({ darkMode }: WhyChooseUsProps) {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section className={`py-24 px-4 ${darkMode ? 'bg-gray-900' : ''}`}
      style={!darkMode ? { background: 'linear-gradient(to bottom, #fde8f3, #f3e5f5, #ede7f6)' } : {}}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className={`text-sm font-semibold tracking-widest uppercase ${darkMode ? 'text-pink-400' : 'text-pink-500'}`}>
            ✨ Why Us ✨
          </span>
          <h2 className={`font-playfair text-4xl sm:text-5xl font-bold mt-3 mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Why Choose{' '}
            <span className="text-gradient">Pallavi Beauty?</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            We go above and beyond to ensure every client leaves feeling beautiful, confident, and transformed
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative group p-6 rounded-3xl overflow-hidden cursor-default transition-all duration-400 ${
                darkMode
                  ? 'bg-gray-800 border border-gray-700 hover:border-pink-700/50'
                  : 'bg-white border border-pink-100 hover:border-pink-300 shadow-sm hover:shadow-2xl hover:shadow-pink-200/40'
              }`}
            >
              {/* Gradient accent top border */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${reason.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${reason.gradient} flex items-center justify-center text-3xl mb-5 shadow-lg`}
              >
                {reason.icon}
              </motion.div>

              <h3 className={`font-playfair text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {reason.title}
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {reason.description}
              </p>

              {/* Decorative circle */}
              <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${reason.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-14 relative rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #e91e8c 0%, #9c27b0 50%, #673ab7 100%)' }}
        >
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.5) 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }}
          />
          <div className="relative p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white mb-2">
                Ready for Your Beauty Transformation?
              </h3>
              <p className="text-white/80 text-lg">
                Book your appointment today and let our experts enhance your natural beauty ✨
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex-shrink-0 px-8 py-4 bg-white text-purple-700 font-bold text-lg rounded-full shadow-2xl hover:bg-pink-50 transition-all duration-300 flex items-center gap-2"
            >
              📅 Book Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
