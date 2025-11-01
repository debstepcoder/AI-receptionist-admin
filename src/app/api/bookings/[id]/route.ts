import { connectToDatabase } from '@/lib/db/connection';
import { Booking } from '@/lib/db/models';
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
      return NextResponse.json({ error: 'Invalid booking ID format' }, { status: 400 });
    }

    await connectToDatabase();
    const booking = await Booking.findById(id)
      .populate('doctor', 'name department')
      .populate('patient', 'name phone');

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    return NextResponse.json(booking);
  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch booking',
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

    console.log('PUT request for booking ID:', id);

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      console.error('Invalid MongoDB ObjectId format:', id);
      return NextResponse.json({ error: 'Invalid booking ID format' }, { status: 400 });
    }

    await connectToDatabase();
    const data = await request.json();

    const booking = await Booking.findByIdAndUpdate(
      id,
      {
        doctor: data.doctor,
        patient: data.patient,
        slot: data.slot,
        status: data.status
      },
      { 
        new: true,
        runValidators: true 
      }
    )
    .populate('doctor', 'name department')
    .populate('patient', 'name phone');

    if (!booking) {
      console.error('Booking not found:', id);
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    console.log('Booking updated successfully:', id);
    return NextResponse.json(booking);
  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Failed to update booking' 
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

    console.log('DELETE request for booking ID:', id);

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      console.error('Invalid MongoDB ObjectId format:', id);
      return NextResponse.json({ error: 'Invalid booking ID format' }, { status: 400 });
    }

    await connectToDatabase();

    const booking = await Booking.findByIdAndDelete(id);

    if (!booking) {
      console.error('Booking not found:', id);
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    console.log('Booking deleted successfully:', id);
    return NextResponse.json({ 
      success: true,
      message: 'Booking deleted successfully',
      id: id
    });

  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json({
      error: error instanceof Error ? error.message : 'Failed to delete booking'
    }, { status: 500 });
  }
}
