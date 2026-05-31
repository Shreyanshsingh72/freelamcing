import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle, Sparkles, X } from 'lucide-react';
import { appointmentStore } from '../store/appointmentStore';
import { allServices, timeSlots } from '../data/salonData';

interface BookingFormProps {
  darkMode: boolean;
}

interface FormData {
  customerName: string;
  mobileNumber: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
}

const initialForm: FormData = {
  customerName: '',
  mobileNumber: '',
  email: '',
  service: '',
  preferredDate: '',
  preferredTime: '',
  additionalNotes: '',
};

export default function BookingForm({ darkMode }: BookingFormProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<any>(null);
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.customerName.trim()) newErrors.customerName = 'Name is required';
    if (!form.mobileNumber.match(/^[6-9]\d{9}$/)) newErrors.mobileNumber = 'Enter valid 10-digit mobile number';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Enter valid email address';
    if (!form.service) newErrors.service = 'Please select a service';
    if (!form.preferredDate) newErrors.preferredDate = 'Please select a date';
    if (!form.preferredTime) newErrors.preferredTime = 'Please select a time slot';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const appointment = appointmentStore.add(form);
    setConfirmedAppointment(appointment);
    setForm(initialForm);
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const today = new Date().toISOString().split('T')[0];

  const inputClass = (field: keyof FormData) => `
    w-full px-4 py-3.5 rounded-xl text-sm transition-all duration-300 input-field
    ${darkMode
      ? 'bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:border-pink-500'
      : 'bg-white border border-pink-200 text-gray-800 placeholder-gray-400 focus:border-pink-500'
    }
    ${errors[field] ? 'border-red-400 bg-red-50/10' : ''}
  `;

  return (
    <section id="booking" className={`py-24 px-4 relative overflow-hidden ${darkMode ? 'bg-gray-900' : ''}`}
      style={!darkMode ? { background: 'linear-gradient(135deg, #1a0a2e 0%, #2d0a4e 30%, #4a0e6e 60%, #6b1a8e 100%)' } : {}}>
      
      {!darkMode && (
        <>
          <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(233,30,140,0.08) 0%, transparent 50%), 
                              radial-gradient(circle at 80% 20%, rgba(156,39,176,0.08) 0%, transparent 50%)`
          }} />
        </>
      )}

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-pink-400">
            ✨ Book an Appointment ✨
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold mt-3 mb-4 text-white">
            Reserve Your{' '}
            <span className="bg-gradient-to-r from-pink-400 to-yellow-300 bg-clip-text text-transparent">
              Beauty Session
            </span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Fill in the details below and we'll confirm your appointment within 24 hours
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`rounded-3xl p-8 sm:p-10 shadow-2xl ${
            darkMode
              ? 'bg-gray-800 border border-gray-700'
              : 'bg-white/10 backdrop-blur-xl border border-white/20'
          }`}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  <User className="w-4 h-4 inline mr-2 text-pink-400" />
                  Customer Name *
                </label>
                <input
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass('customerName')}
                />
                {errors.customerName && <p className="text-red-400 text-xs mt-1">{errors.customerName}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  <Phone className="w-4 h-4 inline mr-2 text-pink-400" />
                  Mobile Number *
                </label>
                <input
                  name="mobileNumber"
                  value={form.mobileNumber}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className={inputClass('mobileNumber')}
                />
                {errors.mobileNumber && <p className="text-red-400 text-xs mt-1">{errors.mobileNumber}</p>}
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  <Mail className="w-4 h-4 inline mr-2 text-pink-400" />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClass('email')}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  <Sparkles className="w-4 h-4 inline mr-2 text-pink-400" />
                  Select Service *
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={inputClass('service')}
                >
                  <option value="">Choose a service...</option>
                  {allServices.map(svc => (
                    <option key={svc} value={svc}>{svc}</option>
                  ))}
                </select>
                {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2 text-pink-400" />
                  Preferred Date *
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={handleChange}
                  min={today}
                  className={inputClass('preferredDate')}
                />
                {errors.preferredDate && <p className="text-red-400 text-xs mt-1">{errors.preferredDate}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  <Clock className="w-4 h-4 inline mr-2 text-pink-400" />
                  Preferred Time *
                </label>
                <select
                  name="preferredTime"
                  value={form.preferredTime}
                  onChange={handleChange}
                  className={inputClass('preferredTime')}
                >
                  <option value="">Choose time slot...</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
                {errors.preferredTime && <p className="text-red-400 text-xs mt-1">{errors.preferredTime}</p>}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                <MessageSquare className="w-4 h-4 inline mr-2 text-pink-400" />
                Additional Notes (Optional)
              </label>
              <textarea
                name="additionalNotes"
                value={form.additionalNotes}
                onChange={handleChange}
                rows={3}
                placeholder="Any special requests or additional information..."
                className={`${inputClass('additionalNotes')} resize-none`}
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={!isSubmitting ? { scale: 1.02, boxShadow: '0 20px 50px rgba(233,30,140,0.5)' } : {}}
              whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              className="w-full py-4 gradient-primary text-white font-bold text-lg rounded-xl shadow-2xl shadow-pink-500/30 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full loading-spinner" />
                  Processing Your Booking...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Confirm Appointment
                  <Calendar className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8"
        >
          {[
            { icon: '📱', title: 'Instant Confirmation', desc: 'Get confirmation via SMS & Email' },
            { icon: '🔄', title: 'Easy Rescheduling', desc: 'Call us 24hrs before to reschedule' },
            { icon: '💝', title: 'First Visit Discount', desc: '15% off on your first appointment' },
          ].map((item, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center">
              <div className="text-3xl mb-2">{item.icon}</div>
              <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
              <p className="text-white/60 text-xs">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Confirmation Popup */}
      <AnimatePresence>
        {confirmedAppointment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0, y: 50 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`max-w-md w-full rounded-3xl p-8 text-center shadow-2xl relative ${
                darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white'
              }`}
            >
              <button
                onClick={() => setConfirmedAppointment(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl pulse-glow"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>

              <h3 className={`font-playfair text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Appointment Confirmed! 🎉
              </h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Your beauty session has been successfully booked!
              </p>

              <div className={`rounded-2xl p-5 mb-6 text-left space-y-3 ${darkMode ? 'bg-gray-800' : 'bg-pink-50'}`}>
                <div className="flex justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Booking ID</span>
                  <span className={`font-bold text-pink-500 font-mono text-xs`}>{confirmedAppointment.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Customer</span>
                  <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{confirmedAppointment.customerName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Service</span>
                  <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{confirmedAppointment.service}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Date</span>
                  <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {new Date(confirmedAppointment.preferredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Time</span>
                  <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{confirmedAppointment.preferredTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Status</span>
                  <span className="font-semibold text-green-500 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Confirmed
                  </span>
                </div>
              </div>

              <p className={`text-xs mb-6 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                📱 Confirmation sent to {confirmedAppointment.mobileNumber} & {confirmedAppointment.email}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setConfirmedAppointment(null)}
                className="w-full py-3 gradient-primary text-white font-semibold rounded-xl shadow-lg"
              >
                ✨ Thank You! Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
