import { connectToDatabase } from '@/lib/db/connection';
import { Booking } from '@/lib/db/models';
import { NextResponse } from 'next/server';

/**
 * Generate custom booking ID based on date and time slot
 * Format: DDMMYYHHMM + 3-digit counter
 * Example: 02/11/2025 10:00 AM-11:00 AM => 0211251011001
 */
async function generateBookingId(date: Date, timeSlot: string): Promise<string> {
  // Extract date components
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  
  // Extract hour from time slot (e.g., "10:00 AM - 11:00 AM" => "10")
  const timeMatch = timeSlot.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!timeMatch) {
    throw new Error('Invalid time slot format');
  }
  
  let hour = parseInt(timeMatch[1]);
  const minute = timeMatch[2];
  const period = timeMatch[3].toUpperCase();
  
  // Convert to 24-hour format
  if (period === 'PM' && hour !== 12) {
    hour += 12;
  } else if (period === 'AM' && hour === 12) {
    hour = 0;
  }
  
  const hourStr = String(hour).padStart(2, '0');
  const minuteStr = minute;
  
  // Create base ID: DDMMYYHHMM
  const baseId = `${day}${month}${year}${hourStr}${minuteStr}`;
  
  // Find existing bookings with same base ID pattern
  const existingBookings = await Booking.find({
    bookingId: new RegExp(`^${baseId}`)
  }).sort({ bookingId: -1 }).limit(1);
  
  let counter = 1;
  if (existingBookings.length > 0) {
    const lastBookingId = existingBookings[0].bookingId;
    const lastCounter = parseInt(lastBookingId.slice(-3));
    counter = lastCounter + 1;
  }
  
  const counterStr = String(counter).padStart(3, '0');
  return `${baseId}${counterStr}`;
}

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get('doctorId');
    const patientId = searchParams.get('patientId');
    const date = searchParams.get('date');
    const status = searchParams.get('status');

    let query: any = {};

    if (doctorId) query.doctor = doctorId;
    if (patientId) query.patient = patientId;
    if (date) query['slot.date'] = new Date(date);
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('doctor', 'name department')
      .populate('patient', 'name phone')
      .sort({ 'slot.date': -1, 'slot.time': 1 });

    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const data = await request.json();
    
    // Validate required fields
    if (!data.slot?.date || !data.slot?.time) {
      return NextResponse.json({ error: 'Date and time slot are required' }, { status: 400 });
    }
    
    // Generate custom booking ID
    const bookingDate = new Date(data.slot.date);
    const bookingId = await generateBookingId(bookingDate, data.slot.time);
    
    // Create booking with custom ID
    const booking = new Booking({
      ...data,
      bookingId
    });
    
    await booking.save();
    
    const populatedBooking = await Booking.findById(booking._id)
      .populate('doctor', 'name department')
      .populate('patient', 'name phone');

    return NextResponse.json(populatedBooking, { status: 201 });
  } catch (error) {
    console.error('Booking creation error:', error);
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Failed to create booking' 
    }, { status: 500 });
  }
}