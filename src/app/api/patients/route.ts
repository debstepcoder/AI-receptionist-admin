import { connectToDatabase } from '@/lib/db/connection';
import { Patient, Booking } from '@/lib/db/models';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectToDatabase();
    
    // Get all patients
    const patients = await Patient.find({}).sort({ name: 1 }).lean();
    
    // For each patient, fetch their bookings
    const patientsWithBookings = await Promise.all(
      patients.map(async (patient) => {
        const bookings = await Booking.find({ patient: patient._id })
          .select('_id bookingId slot status')
          .sort({ 'slot.date': -1 })
          .lean();
        
        return {
          ...patient,
          bookings
        };
      })
    );
    
    return NextResponse.json(patientsWithBookings);
  } catch (error) {
    console.error('Error fetching patients:', error);
    return NextResponse.json({ error: 'Failed to fetch patients' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const patient = new Patient(data);
    await patient.save();
    return NextResponse.json(patient, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create patient' }, { status: 500 });
  }
}