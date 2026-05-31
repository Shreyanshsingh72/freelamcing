export interface Appointment {
  id: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

const STORAGE_KEY = 'pallavi_appointments';

export const appointmentStore = {
  getAll: (): Appointment[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  add: (appointment: Omit<Appointment, 'id' | 'status' | 'createdAt'>): Appointment => {
    const appointments = appointmentStore.getAll();
    const newAppointment: Appointment = {
      ...appointment,
      id: `APT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    appointments.push(newAppointment);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    return newAppointment;
  },

  updateStatus: (id: string, status: Appointment['status']): void => {
    const appointments = appointmentStore.getAll();
    const index = appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      appointments[index].status = status;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    }
  },

  delete: (id: string): void => {
    const appointments = appointmentStore.getAll();
    const filtered = appointments.filter(a => a.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  getStats: () => {
    const appointments = appointmentStore.getAll();
    return {
      total: appointments.length,
      pending: appointments.filter(a => a.status === 'pending').length,
      confirmed: appointments.filter(a => a.status === 'confirmed').length,
      completed: appointments.filter(a => a.status === 'completed').length,
      cancelled: appointments.filter(a => a.status === 'cancelled').length,
    };
  }
};
