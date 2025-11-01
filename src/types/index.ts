export interface Resident {
  id: string;
  name: string;
  age: number;
  room: string;
  admissionDate: string;
  medicalCondition: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  shift: string;
}

export interface Appointment {
  id: string;
  residentId: string;
  residentName: string;
  type: string;
  date: string;
  time: string;
  doctor: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  type: string;
  capacity: number;
  occupied: number;
  status: 'available' | 'occupied' | 'maintenance';
}
