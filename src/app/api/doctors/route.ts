import { connectToDatabase } from '@/lib/db/connection';
import { Doctor } from '@/lib/db/models';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectToDatabase();
    const doctors = await Doctor.find({}).sort({ name: 1 });
    return NextResponse.json(doctors);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch doctors' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const doctor = new Doctor(data);
    await doctor.save();
    return NextResponse.json(doctor, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create doctor' }, { status: 500 });
  }
}