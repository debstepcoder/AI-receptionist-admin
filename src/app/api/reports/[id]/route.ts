import { connectToDatabase } from '@/lib/db/connection';
import { Report, Booking } from '@/lib/db/models';
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params;
    const id = rawId?.trim();

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid report ID format' }, { status: 400 });
    }

    await connectToDatabase();
    const report = await Report.findById(id)
      .populate('doctor', 'name department')
      .populate('patient', 'name phone')
      .populate('booking', 'bookingId');

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }
    return NextResponse.json(report);
  } catch (error) {
    console.error('Error fetching report:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch report',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params;
    const id = rawId?.trim();

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid report ID format' }, { status: 400 });
    }

    await connectToDatabase();
    const data = await request.json();
    
    const report = await Report.findByIdAndUpdate(
      id,
      {
        patient: data.patient,
        doctor: data.doctor,
        booking: data.booking || undefined,
        diagnosis: data.diagnosis,
        prescription: data.prescription,
        notes: data.notes,
        date: data.date
      },
      { new: true, runValidators: true }
    )
      .populate('doctor', 'name department')
      .populate('patient', 'name phone')
      .populate('booking', 'bookingId');

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }
    return NextResponse.json(report);
  } catch (error) {
    console.error('Error updating report:', error);
    return NextResponse.json({ 
      error: 'Failed to update report',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params;
    const id = rawId?.trim();

    console.log('DELETE request for report ID:', id);

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      console.error('Invalid MongoDB ObjectId format:', id);
      return NextResponse.json({ error: 'Invalid report ID format' }, { status: 400 });
    }

    await connectToDatabase();

    const report = await Report.findByIdAndDelete(id);
    
    if (!report) {
      console.error('Report not found:', id);
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }
    
    console.log('Report deleted successfully:', id);
    return NextResponse.json({ 
      success: true,
      message: 'Report deleted successfully',
      id: id
    });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Failed to delete report' 
    }, { status: 500 });
  }
}