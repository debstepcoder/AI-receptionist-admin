import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

import mongoose from 'mongoose';
import { Booking } from '../src/lib/db/models';
import { connectToDatabase } from '../src/lib/db/connection';

// Function to generate booking ID from date/time
function generateBookingIdFromSlot(slot: any): string {
  const date = new Date(slot.date);
  const time = slot.time; // e.g., "11:00 AM - 12:00 PM"
  
  // Extract hour from time string
  const timeMatch = time.match(/(\d+):(\d+)\s*(AM|PM)/);
  if (!timeMatch) {
    console.log(`Could not parse time: ${time}`);
    return '';
  }
  
  let hour = parseInt(timeMatch[1]);
  const minute = timeMatch[2];
  const ampm = timeMatch[3];
  
  // Convert to 24-hour format
  if (ampm === 'PM' && hour !== 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;
  
  // Format: DDMMYYHHMM
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  const hourStr = String(hour).padStart(2, '0');
  
  return `${day}${month}${year}${hourStr}${minute}`;
}

async function fixBookings() {
  try {
    console.log('Connecting to database...');
    await connectToDatabase();

    console.log('\nFetching all bookings...');
    const allBookings = await Booking.find({});

    console.log(`\nTotal bookings in database: ${allBookings.length}`);
    
    let fixed = 0;
    let alreadyHaveId = 0;
    let errors = 0;

    for (const booking of allBookings) {
      if (booking.bookingId) {
        console.log(`✓ Booking ${booking._id} already has ID: ${booking.bookingId}`);
        alreadyHaveId++;
        continue;
      }

      try {
        // Generate base booking ID from slot
        const baseId = generateBookingIdFromSlot(booking.slot);
        
        if (!baseId) {
          console.log(`✗ Could not generate ID for booking ${booking._id}`);
          errors++;
          continue;
        }

        // Find existing bookings with similar IDs to determine counter
        const pattern = new RegExp(`^${baseId}`);
        const existingBookings = await Booking.find({ 
          bookingId: { $regex: pattern } 
        }).sort({ bookingId: -1 });

        let counter = 1;
        if (existingBookings.length > 0) {
          const lastBookingId = existingBookings[0].bookingId;
          const lastCounter = parseInt(lastBookingId.slice(-3));
          counter = lastCounter + 1;
        }

        const newBookingId = `${baseId}${String(counter).padStart(3, '0')}`;
        
        booking.bookingId = newBookingId;
        await booking.save();
        
        console.log(`✓ Added booking ID ${newBookingId} to booking ${booking._id}`);
        fixed++;
      } catch (error) {
        console.log(`✗ Error fixing booking ${booking._id}:`, error);
        errors++;
      }
    }

    console.log('\n=== Fix Bookings Summary ===');
    console.log(`Total bookings: ${allBookings.length}`);
    console.log(`Already had booking ID: ${alreadyHaveId}`);
    console.log(`Fixed: ${fixed}`);
    console.log(`Errors: ${errors}`);
    console.log('============================\n');

    process.exit(0);
  } catch (error) {
    console.error('Fix failed:', error);
    process.exit(1);
  }
}

fixBookings();
