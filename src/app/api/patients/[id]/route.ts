import { connectToDatabase } from '@/lib/db/connection';
import { Patient } from '@/lib/db/models';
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
      return NextResponse.json({ error: 'Invalid patient ID format' }, { status: 400 });
    }

    await connectToDatabase();
    const patient = await Patient.findById(id);
    
    if (!patient) {
      return NextResponse.json({ error: 'Patient not found' }, { status: 404 });
    }
    
    return NextResponse.json(patient);
  } catch (error) {
    console.error('Error fetching patient:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch patient',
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
      return NextResponse.json({ error: 'Invalid patient ID format' }, { status: 400 });
    }

    await connectToDatabase();
    const data = await request.json();
    
    const patient = await Patient.findByIdAndUpdate(
      id, 
      data, 
      { new: true, runValidators: true }
    );
    
    if (!patient) {
      return NextResponse.json({ error: 'Patient not found' }, { status: 404 });
    }
    
    return NextResponse.json(patient);
  } catch (error) {
    console.error('Error updating patient:', error);
    return NextResponse.json({ 
      error: 'Failed to update patient',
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

    console.log('DELETE request for patient ID:', id);

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      console.error('Invalid MongoDB ObjectId format:', id);
      return NextResponse.json({ error: 'Invalid patient ID format' }, { status: 400 });
    }

    await connectToDatabase();
    
    const patient = await Patient.findByIdAndDelete(id);
    
    if (!patient) {
      console.error('Patient not found:', id);
      return NextResponse.json({ error: 'Patient not found' }, { status: 404 });
    }
    
    console.log('Patient deleted successfully:', id);
    return NextResponse.json({ 
      success: true,
      message: 'Patient deleted successfully',
      id: id
    });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Failed to delete patient' 
    }, { status: 500 });
  }
}