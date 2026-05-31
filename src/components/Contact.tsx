import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      lines: ['+91 98765 43210', '+91 87654 32109'],
      color: 'text-pink-500',
      bg: darkMode ? 'bg-pink-950/30' : 'bg-pink-50',
      action: () => window.open('tel:+919876543210'),
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      lines: ['+91 98765 43210', 'Message us anytime'],
      color: 'text-green-500',
      bg: darkMode ? 'bg-green-950/30' : 'bg-green-50',
      action: () => window.open('https://wa.me/919876543210?text=Hi%20Pallavi%20Beauty%20Parlor%2C%20I%20would%20like%20to%20book%20an%20appointment.'),
    },
    {
      icon: Mail,
      title: 'Email Us',
      lines: ['pallavibeauty@gmail.com', 'info@pallavibeauty.com'],
      color: 'text-purple-500',
      bg: darkMode ? 'bg-purple-950/30' : 'bg-purple-50',
      action: () => window.open('mailto:pallavibeauty@gmail.com'),
    },
    {
      icon: MapPin,
      title: 'Our Location',
      lines: ['Shop No. 12, Beauty Plaza,', 'MG Road, Mumbai - 400001'],
      color: 'text-rose-500',
      bg: darkMode ? 'bg-rose-950/30' : 'bg-rose-50',
      action: () => window.open('https://maps.google.com/?q=Mumbai+Beauty+Parlor'),
    },
    {
      icon: Clock,
      title: 'Working Hours',
      lines: ['Mon – Sat: 9:00 AM – 8:00 PM', 'Sun: 10:00 AM – 6:00 PM'],
      color: 'text-amber-500',
      bg: darkMode ? 'bg-amber-950/30' : 'bg-amber-50',
      action: undefined,
    },
  ];

  return (
    <section id="contact" className={`py-24 px-4 ${
      darkMode ? 'bg-gray-900' : ''
    }`}
    style={!darkMode ? { background: 'linear-gradient(135deg, #1a0a2e 0%, #2d0a4e 40%, #4a0e6e 70%, #6b1a8e 100%)' } : {}}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-pink-400">
            ✨ Get In Touch ✨
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold mt-3 mb-4 text-white">
            Contact{' '}
            <span className="bg-gradient-to-r from-pink-400 to-yellow-300 bg-clip-text text-transparent">
              Us
            </span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            We'd love to hear from you. Reach out to us via any of the channels below
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1 space-y-4"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={item.action ? { scale: 1.02, x: 4 } : {}}
                onClick={item.action}
                className={`flex items-start gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 ${item.action ? 'cursor-pointer hover:bg-white/15' : ''} transition-all duration-300`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? item.bg : 'bg-white/10'}`}>
                  <item.icon className={`w-5 h-5 ${darkMode ? item.color : 'text-white'}`} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-1">{item.title}</p>
                  {item.lines.map((line, li) => (
                    <p key={li} className="text-white/70 text-xs">{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Social Media */}
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <p className="text-white font-semibold text-sm mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { emoji: '📸', label: 'Instagram', color: 'hover:bg-pink-600', url: '#' },
                  { emoji: '👍', label: 'Facebook', color: 'hover:bg-blue-600', url: '#' },
                  { emoji: '▶️', label: 'YouTube', color: 'hover:bg-red-600', url: '#' },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.url}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-11 h-11 bg-white/10 ${social.color} rounded-xl flex items-center justify-center transition-all duration-300 border border-white/20 text-lg`}
                    title={social.label}
                  >
                    {social.emoji}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/919876543210?text=Hi%20Pallavi%20Beauty%20Parlor%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 w-full py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-2xl shadow-xl shadow-green-500/30 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </motion.a>
          </motion.div>

          {/* Map + Quick Booking */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Google Map Embed */}
            <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl" style={{ height: '350px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0245067696946!2d72.82723!3d19.0284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce76c0000001%3A0x5c8b5c8b5c8b5c8b!2sMG%20Road%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pallavi Beauty Parlor Location"
              />
            </div>

            {/* Quick Contact Form */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6">
              <h3 className="text-white font-semibold text-lg mb-4">Send us a Quick Message</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 text-sm focus:outline-none focus:border-pink-400 transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 text-sm focus:outline-none focus:border-pink-400 transition-colors"
                />
              </div>
              <textarea
                placeholder="Your message..."
                rows={3}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 text-sm focus:outline-none focus:border-pink-400 transition-colors resize-none mb-4"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 gradient-primary text-white font-semibold rounded-xl shadow-lg"
              >
                ✨ Send Message
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
