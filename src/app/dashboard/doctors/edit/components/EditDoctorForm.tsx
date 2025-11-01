'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SlotManager from '@/components/SlotManager';

interface Doctor {
  _id: string;
  name: string;
  department: string;
  degree: string;
  fees: number;
  slots: {
    time: string;
    capacity: number;
    booked: {
      patient_name: string;
      patient_phone: string;
      booking_time: string;
    }[];
  }[];
}

interface EditDoctorFormProps {
  doctorId: string;
}

export default function EditDoctorForm({ doctorId }: EditDoctorFormProps) {
  const router = useRouter();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState<Partial<Doctor>>({});

  useEffect(() => {
    const trimmedId = doctorId?.trim();
    console.log('EditDoctorForm mounted with doctorId:', trimmedId);
    console.log('Original doctorId:', JSON.stringify(doctorId));
    console.log('doctorId type:', typeof doctorId);
    console.log('doctorId length:', doctorId?.length);
    console.log('trimmed length:', trimmedId?.length);
    
    if (trimmedId) {
      fetchDoctor(trimmedId);
    } else {
      setError('Invalid doctor ID provided');
      setLoading(false);
    }
  }, [doctorId]);

  const fetchDoctor = async (id: string) => {
    try {
      setLoading(true);
      setError('');
      console.log('Fetching doctor with ID:', id);
      console.log('ID type:', typeof id);
      console.log('ID value:', JSON.stringify(id));
      console.log('ID length:', id.length);

      const url = `/api/doctors/${encodeURIComponent(id)}`;
      console.log('Fetching from URL:', url);

      const response = await fetch(url);
      console.log('Response status:', response.status);
      
      const data = await response.json();
      console.log('Response data:', data);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch doctor');
      }

      if (!data._id) {
        throw new Error('Invalid doctor data received');
      }

      console.log('Setting doctor data:', data);
      setDoctor(data);
      setFormData(data);
    } catch (error) {
      console.error('Error fetching doctor:', error);
      setError(error instanceof Error ? error.message : 'Failed to load doctor');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedId = doctorId?.trim();
    
    if (!trimmedId) {
      setError('Invalid doctor ID');
      return;
    }
    
    try {
      const response = await fetch(`/api/doctors/${encodeURIComponent(trimmedId)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update doctor');
      }

      router.push('/dashboard/doctors');
      router.refresh();
    } catch (error) {
      console.error('Error updating doctor:', error);
      setError(error instanceof Error ? error.message : 'Failed to update doctor');
    }
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">Edit Doctor</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            required
          />
        </div>

        <div>
          <label htmlFor="department" className="block text-sm font-medium text-gray-700">
            Department
          </label>
          <input
            type="text"
            id="department"
            value={formData.department || ''}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            required
          />
        </div>

        <div>
          <label htmlFor="degree" className="block text-sm font-medium text-gray-700">
            Degree
          </label>
          <input
            type="text"
            id="degree"
            value={formData.degree || ''}
            onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            required
          />
        </div>

        <div>
          <label htmlFor="fees" className="block text-sm font-medium text-gray-700">
            Fees
          </label>
          <input
            type="number"
            id="fees"
            value={formData.fees || ''}
            onChange={(e) => setFormData({ ...formData, fees: Number(e.target.value) })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Appointment Slots
          </label>
          <SlotManager
            slots={formData.slots || []}
            onChange={(slots) => setFormData({ ...formData, slots })}
          />
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}