import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Phone, Mail, Clock, CheckCircle, XCircle, RefreshCw, Trash2, BarChart3, Sparkles, Search, Filter } from 'lucide-react';
import { appointmentStore, Appointment } from '../store/appointmentStore';

interface AdminDashboardProps {
  darkMode: boolean;
  onClose: () => void;
}

const statusColors = {
  pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
  confirmed: 'text-green-400 bg-green-400/10 border-green-400/30',
  completed: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
  cancelled: 'text-red-400 bg-red-400/10 border-red-400/30',
};

const statusIcons = {
  pending: Clock,
  confirmed: CheckCircle,
  completed: Sparkles,
  cancelled: XCircle,
};

export default function AdminDashboard({ darkMode, onClose }: AdminDashboardProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<'all' | Appointment['status']>('all');
  const [search, setSearch] = useState('');
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 });

  const loadData = () => {
    setAppointments(appointmentStore.getAll());
    setStats(appointmentStore.getStats());
  };

  useEffect(() => { loadData(); }, []);

  const handleStatus = (id: string, status: Appointment['status']) => {
    appointmentStore.updateStatus(id, status);
    loadData();
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this appointment?')) {
      appointmentStore.delete(id);
      loadData();
    }
  };

  const filtered = appointments
    .filter(a => filter === 'all' || a.status === filter)
    .filter(a =>
      search === '' ||
      a.customerName.toLowerCase().includes(search.toLowerCase()) ||
      a.mobileNumber.includes(search) ||
      a.service.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`w-full max-w-6xl my-8 rounded-3xl shadow-2xl overflow-hidden ${
          darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white'
        }`}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="gradient-primary p-6 flex items-center justify-between">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6" />
              Admin Dashboard
            </h2>
            <p className="text-white/70 text-sm mt-1">Pallavi Beauty Parlor — Appointment Management</p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={loadData}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        <div className="p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
            {[
              { label: 'Total', value: stats.total, color: 'from-pink-500 to-purple-600', icon: Calendar },
              { label: 'Confirmed', value: stats.confirmed, color: 'from-green-400 to-emerald-600', icon: CheckCircle },
              { label: 'Pending', value: stats.pending, color: 'from-yellow-400 to-amber-600', icon: Clock },
              { label: 'Completed', value: stats.completed, color: 'from-blue-400 to-indigo-600', icon: Sparkles },
              { label: 'Cancelled', value: stats.cancelled, color: 'from-red-400 to-rose-600', icon: XCircle },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}
              >
                <stat.icon className="w-5 h-5 mb-2 opacity-80" />
                <div className="text-2xl font-bold font-playfair">{stat.value}</div>
                <div className="text-white/80 text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className={`flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
            }`}>
              <Search className="w-4 h-4 text-gray-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name, phone, or service..."
                className={`flex-1 bg-transparent text-sm focus:outline-none ${darkMode ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Filter className={`w-4 h-4 mt-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
              {(['all', 'confirmed', 'pending', 'completed', 'cancelled'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
                    filter === f
                      ? 'gradient-primary text-white shadow-md'
                      : darkMode
                      ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 border border-gray-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Appointments List */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📋</div>
              <p className={`text-lg font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                No Appointments Found
              </p>
              <p className={`text-sm mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                {appointments.length === 0
                  ? 'No appointments have been booked yet. Appointments will appear here once clients book them.'
                  : 'No appointments match your current filter.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              <AnimatePresence>
                {filtered.map((apt, i) => {
                  const StatusIcon = statusIcons[apt.status];
                  return (
                    <motion.div
                      key={apt.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: i * 0.03 }}
                      className={`p-4 rounded-2xl border transition-all ${
                        darkMode
                          ? 'bg-gray-800 border-gray-700 hover:border-pink-700/30'
                          : 'bg-gray-50 border-gray-200 hover:border-pink-200 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex flex-wrap items-start gap-4">
                        {/* Main Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <h4 className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {apt.customerName}
                            </h4>
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColors[apt.status]}`}>
                              <StatusIcon className="w-3 h-3" />
                              {apt.status}
                            </span>
                            <span className={`text-xs font-mono ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                              {apt.id}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1">
                            <span className={`flex items-center gap-1 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              <Sparkles className="w-3 h-3 text-pink-400" /> {apt.service}
                            </span>
                            <span className={`flex items-center gap-1 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              <Calendar className="w-3 h-3 text-purple-400" />
                              {new Date(apt.preferredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                            <span className={`flex items-center gap-1 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              <Clock className="w-3 h-3 text-blue-400" /> {apt.preferredTime}
                            </span>
                            <span className={`flex items-center gap-1 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              <Phone className="w-3 h-3 text-green-400" /> {apt.mobileNumber}
                            </span>
                            <span className={`flex items-center gap-1 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              <Mail className="w-3 h-3 text-amber-400" /> {apt.email}
                            </span>
                            {apt.additionalNotes && (
                              <span className={`text-xs italic ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                Note: {apt.additionalNotes}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 flex-wrap">
                          {apt.status !== 'confirmed' && (
                            <button
                              onClick={() => handleStatus(apt.id, 'confirmed')}
                              className="px-3 py-1.5 bg-green-500/10 text-green-500 border border-green-500/30 rounded-lg text-xs font-medium hover:bg-green-500/20 transition-colors"
                            >
                              ✓ Confirm
                            </button>
                          )}
                          {apt.status !== 'completed' && (
                            <button
                              onClick={() => handleStatus(apt.id, 'completed')}
                              className="px-3 py-1.5 bg-blue-500/10 text-blue-500 border border-blue-500/30 rounded-lg text-xs font-medium hover:bg-blue-500/20 transition-colors"
                            >
                              ✓ Complete
                            </button>
                          )}
                          {apt.status !== 'cancelled' && (
                            <button
                              onClick={() => handleStatus(apt.id, 'cancelled')}
                              className="px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg text-xs font-medium hover:bg-red-500/20 transition-colors"
                            >
                              ✗ Cancel
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(apt.id)}
                            className="p-1.5 bg-gray-500/10 text-gray-400 border border-gray-500/30 rounded-lg hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <span className={`text-xs ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
                            {new Date(apt.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
