export interface PatientProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  bloodType: string;
  allergies: string;
  emergencyContact: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail?: string;
  patientPhone?: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'confirmed';
  notes?: string;
}

export interface HealthRecord {
  id: string;
  patientId: string;
  date: string;
  type: 'Prescription' | 'Lab Result' | 'Visit Summary' | 'Vaccination';
  doctorName: string;
  description: string;
  notes?: string;
}

export interface Doctor {
  id: string;
  name: string;
  department: string;
  specialty: string;
  degree: string;
  imageUrl: string;
  availability: string; // e.g., "Mon, Wed, Fri"
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  longDescription: string;
  services: string[];
}
