import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface StatsCounterProps {
  darkMode: boolean;
}

const stats = [
  { value: 10, suffix: '+', label: 'Years in Business', icon: '🏆', desc: 'Premium beauty services' },
  { value: 5000, suffix: '+', label: 'Happy Clients', icon: '💝', desc: 'Satisfied customers' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', icon: '⭐', desc: 'Client satisfaction' },
  { value: 50, suffix: '+', label: 'Services Offered', icon: '💄', desc: 'Beauty treatments' },
  { value: 20, suffix: '+', label: 'Expert Staff', icon: '👩‍🎨', desc: 'Certified professionals' },
  { value: 500, suffix: '+', label: 'Bridal Makeups', icon: '👰', desc: 'Dream weddings created' },
];

function Counter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function StatsCounter({ darkMode: _ }: StatsCounterProps) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="py-20 px-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #e91e8c 0%, #9c27b0 50%, #673ab7 100%)' }}>
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.5) 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-300 via-pink-200 to-yellow-300" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-3">
            Numbers That Speak For Us
          </h2>
          <p className="text-white/70 text-lg">Our track record of excellence in beauty</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="text-center p-5 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-1">
                <Counter target={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
              <div className="text-white/60 text-xs">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
