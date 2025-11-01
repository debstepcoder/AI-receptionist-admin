import { connectToDatabase } from '@/lib/db/connection';
import { Doctor } from '@/lib/db/models';
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params;
    const id = rawId?.trim();
    
    console.log('GET request for doctor ID:', id);
    console.log('Raw ID:', JSON.stringify(rawId));
    console.log('ID type:', typeof id);
    console.log('ID length:', id?.length);
    console.log('ID chars:', id?.split('').map(c => c.charCodeAt(0)));

    // Validate MongoDB ObjectId format
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      console.error('Invalid MongoDB ObjectId format:', id);
      return NextResponse.json({ error: 'Invalid doctor ID format' }, { status: 400 });
    }

    await connectToDatabase();
    const doctor = await Doctor.findById(id).lean();

    if (!doctor) {
      console.error('Doctor not found:', id);
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    console.log('Doctor found:', doctor._id);
    return NextResponse.json(doctor);
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Failed to fetch doctor' 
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
    
    console.log('PUT request for doctor ID:', id);
    console.log('Raw ID:', JSON.stringify(rawId));
    
    // Validate MongoDB ObjectId format
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      console.error('Invalid MongoDB ObjectId format:', id);
      return NextResponse.json({ error: 'Invalid doctor ID format' }, { status: 400 });
    }

    await connectToDatabase();
    
    // Parse and validate the request body
    const data = await request.json();
    
    // Basic validation of required fields
    if (!data.name || !data.department || !data.degree || typeof data.fees !== 'number') {
      return NextResponse.json({ 
        error: 'Missing or invalid required fields' 
      }, { status: 400 });
    }

    // Update the doctor with validation
    const doctor = await Doctor.findByIdAndUpdate(
      id,
      {
        name: data.name,
        department: data.department,
        degree: data.degree,
        fees: data.fees,
        // Only update slots if they are provided and valid
        ...(Array.isArray(data.slots) ? { slots: data.slots } : {})
      },
      { 
        new: true,
        runValidators: true 
      }
    );

    if (!doctor) {
      console.error('Doctor not found:', id);
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    console.log('Doctor updated successfully:', id);
    return NextResponse.json(doctor);
  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Failed to update doctor' 
    }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split('/').pop();
    
    console.log('DELETE request for ID:', id);

    if (!id) {
      console.error('No ID found in URL');
      return NextResponse.json({ error: 'Doctor ID is required' }, { status: 400 });
    }

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.error('Invalid MongoDB ObjectId format:', id);
      return NextResponse.json({ error: 'Invalid doctor ID format' }, { status: 400 });
    }

    await connectToDatabase();

    // Find and delete the doctor
    const deletedDoctor = await Doctor.findByIdAndDelete(id);

    if (!deletedDoctor) {
      console.error('Doctor not found:', id);
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    console.log('Doctor deleted successfully:', id);
    return NextResponse.json({ 
      success: true,
      message: 'Doctor deleted successfully',
      id: id
    });

  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json({
      error: error instanceof Error ? error.message : 'Failed to delete doctor'
    }, { status: 500 });
  }
}