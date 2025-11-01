import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  department: { type: String, required: true },
  name: { type: String, required: true },
  degree: { type: String, required: true },
  fees: { type: Number, required: true },
  slots: [{
    time: { type: String, required: true },
    capacity: { type: Number, required: true },
    booked: [{
      patient_name: { type: String, required: true },
      patient_phone: { type: String, required: true },
      booking_time: { type: String, required: true }
    }]
  }]
});

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  age: { type: Number },
  gender: { type: String },
  address: { type: String },
  medicalHistory: { type: String }
});

const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, unique: true, required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  slot: {
    time: { type: String, required: true },
    date: { type: Date, required: true }
  },
  status: { type: String, enum: ['scheduled', 'completed', 'cancelled'], default: 'scheduled' },
  createdAt: { type: Date, default: Date.now }
});

const reportSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  diagnosis: { type: String, required: true },
  prescription: { type: String },
  notes: { type: String },
  date: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin'], default: 'admin' },
  createdAt: { type: Date, default: Date.now }
});

export const Doctor = mongoose.models.Doctor || mongoose.model('Doctor', doctorSchema);
export const Patient = mongoose.models.Patient || mongoose.model('Patient', patientSchema);
export const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);

// Delete the cached Report model if it exists to ensure schema updates are applied
if (mongoose.models.Report) {
  delete mongoose.models.Report;
}
export const Report = mongoose.model('Report', reportSchema);

export const User = mongoose.models.User || mongoose.model('User', userSchema);