import { connectToDatabase } from '@/lib/db/connection';
import { Report, Booking } from '@/lib/db/models';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId');
    const doctorId = searchParams.get('doctorId');
    const fromDate = searchParams.get('fromDate');
    const toDate = searchParams.get('toDate');

    let query: any = {};

    if (patientId) query.patient = patientId;
    if (doctorId) query.doctor = doctorId;
    if (fromDate || toDate) {
      query.date = {};
      if (fromDate) query.date.$gte = new Date(fromDate);
      if (toDate) query.date.$lte = new Date(toDate);
    }

    const reports = await Report.find(query)
      .populate('doctor', 'name department')
      .populate('patient', 'name phone')
      .populate('booking', 'bookingId')
      .sort({ date: -1 });

    return NextResponse.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch reports',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    const report = new Report(data);
    await report.save();
    
    const populatedReport = await Report.findById(report._id)
      .populate('doctor', 'name department')
      .populate('patient', 'name phone')
      .populate('booking', 'bookingId');

    return NextResponse.json(populatedReport, { status: 201 });
  } catch (error) {
    console.error('Error creating report:', error);
    return NextResponse.json({ 
      error: 'Failed to create report',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}