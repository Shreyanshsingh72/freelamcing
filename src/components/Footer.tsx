import { motion } from 'framer-motion';
import { Sparkles, Heart, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={`relative overflow-hidden ${darkMode ? 'bg-gray-950' : ''}`}
      style={!darkMode ? { background: 'linear-gradient(135deg, #0d0517 0%, #1a0a2e 40%, #2d0a4e 80%, #1a0a2e 100%)' } : {}}>
      
      {/* Decorative Orbs */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-pink-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center shadow-lg pulse-glow">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-playfair font-bold text-xl text-white">Pallavi Beauty</div>
                <div className="text-xs text-pink-400 tracking-widest">PARLOR</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Enhancing your natural beauty with premium services, expert professionals, and a touch of luxury since 2010.
            </p>
            <div className="flex gap-3">
              {['📸', '👍', '▶️', '📌'].map((emoji, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-base transition-all duration-300 border border-white/10"
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-5 gradient-primary rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Our Services', id: 'services' },
                { label: 'Gallery', id: 'gallery' },
                { label: 'Special Offers', id: 'offers' },
                { label: 'Book Appointment', id: 'booking' },
                { label: 'Contact Us', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/60 hover:text-pink-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500/50 group-hover:bg-pink-400 transition-colors" />
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-5 gradient-primary rounded-full" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                'Hair Cut & Styling',
                'Hair Spa & Coloring',
                'Facial & Cleanup',
                'Bridal Makeup',
                'Party Makeup',
                'Manicure & Pedicure',
                'Nail Art',
                'Waxing & Threading',
              ].map((svc) => (
                <li key={svc}>
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => scrollToSection('services')}
                    className="text-white/60 hover:text-pink-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50 group-hover:bg-purple-400 transition-colors" />
                    {svc}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-5 gradient-primary rounded-full" />
              Contact Info
            </h4>
            <div className="space-y-4">
              {[
                { icon: Phone, text: '+91 98765 43210', sub: '+91 87654 32109', color: 'text-pink-400' },
                { icon: Mail, text: 'pallavibeauty@gmail.com', sub: '', color: 'text-purple-400' },
                { icon: MapPin, text: 'Shop No. 12, Beauty Plaza,', sub: 'MG Road, Mumbai - 400001', color: 'text-rose-400' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`mt-0.5 ${item.color}`}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">{item.text}</p>
                    {item.sub && <p className="text-white/50 text-xs mt-0.5">{item.sub}</p>}
                  </div>
                </div>
              ))}

              <div className="flex gap-2 text-sm text-white/60">
                <span className="text-amber-400">🕐</span>
                Mon-Sat: 9AM – 8PM | Sun: 10AM – 6PM
              </div>
            </div>

            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              className="mt-5 flex items-center justify-center gap-2 w-full py-3 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-400 text-sm font-medium rounded-xl transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </motion.a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Pallavi Beauty Parlor. All rights reserved.
            </p>
            <p className="text-white/40 text-sm flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 mx-0.5" /> for beauty enthusiasts
            </p>
            <div className="flex gap-4 text-xs text-white/40">
              <button className="hover:text-pink-400 transition-colors">Privacy Policy</button>
              <button className="hover:text-pink-400 transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
