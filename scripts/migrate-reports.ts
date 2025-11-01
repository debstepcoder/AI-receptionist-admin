import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

import mongoose from 'mongoose';
import { Booking, Report, Patient, Doctor } from '../src/lib/db/models';
import { connectToDatabase } from '../src/lib/db/connection';

interface IPatient {
  _id: mongoose.Types.ObjectId;
  name: string;
  phone: string;
  email?: string;
  dateOfBirth?: Date;
  address?: string;
}

interface IDoctor {
  _id: mongoose.Types.ObjectId;
  name: string;
  department: string;
  phone: string;
  email?: string;
  slots?: Array<{ time: string; capacity: number }>;
}

interface IReport {
  _id: mongoose.Types.ObjectId;
  patient: IPatient;
  doctor: IDoctor;
  booking?: mongoose.Types.ObjectId;
  diagnosis: string;
  prescription: string;
  notes: string;
  date: Date;
  save: () => Promise<IReport>;
}

async function migrateReports() {
  try {
    console.log('Connecting to database...');
    await connectToDatabase();

    console.log('\nFetching ALL reports to check their status...');
    const allReports = await Report.find({})
      .populate('patient')
      .populate('doctor')
      .populate('booking') as unknown as IReport[];

    console.log(`\nTotal reports in database: ${allReports.length}`);
    
    if (allReports.length > 0) {
      console.log('\n=== Report Status ===');
      for (const report of allReports) {
        console.log(`Report ID: ${report._id}`);
        console.log(`  Patient: ${report.patient?.name || 'DELETED'}`);
        console.log(`  Doctor: ${report.doctor?.name || 'DELETED'}`);
        console.log(`  Date: ${new Date(report.date).toDateString()}`);
        console.log(`  Has Booking: ${report.booking ? 'YES' : 'NO'}`);
        if (report.booking) {
          console.log(`  Booking Object:`, JSON.stringify(report.booking, null, 2));
          console.log(`  Booking ID Field: ${(report.booking as any).bookingId || 'MISSING'}`);
        }
        console.log('---');
      }
    }

    console.log('\n\nFetching reports without booking references...');
    const reportsWithoutBooking = await Report.find({ 
      $or: [
        { booking: null },
        { booking: { $exists: false } }
      ]
    }).populate('patient').populate('doctor') as unknown as IReport[];

    console.log(`Found ${reportsWithoutBooking.length} reports without booking references`);

    let updated = 0;
    let notFound = 0;

    for (const report of reportsWithoutBooking) {
      if (!report.patient || !report.doctor || !report.date) {
        console.log(`Skipping report ${report._id} - missing patient, doctor, or date`);
        notFound++;
        continue;
      }

      // Try to find a matching booking
      const reportDate = new Date(report.date);
      const startOfDay = new Date(reportDate);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(reportDate);
      endOfDay.setHours(23, 59, 59, 999);

      const matchingBooking = await Booking.findOne({
        patient: report.patient._id,
        doctor: report.doctor._id,
        date: {
          $gte: startOfDay,
          $lte: endOfDay
        }
      }).sort({ createdAt: -1 }); // Get the most recent booking if multiple exist

      if (matchingBooking) {
        report.booking = matchingBooking._id;
        await report.save();
        console.log(`✓ Linked report ${report._id} to booking ${matchingBooking.bookingId}`);
        updated++;
      } else {
        console.log(`✗ No matching booking found for report ${report._id} (Patient: ${report.patient.name}, Doctor: ${report.doctor.name}, Date: ${reportDate.toDateString()})`);
        notFound++;
      }
    }

    console.log('\n=== Migration Summary ===');
    console.log(`Total reports processed: ${reportsWithoutBooking.length}`);
    console.log(`Successfully linked: ${updated}`);
    console.log(`No matching booking found: ${notFound}`);
    console.log('=========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrateReports();
