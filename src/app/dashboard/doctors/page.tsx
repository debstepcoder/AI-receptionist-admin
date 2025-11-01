'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Slot {
  time: string;
  capacity: number;
  booked: {
    patient_name: string;
    patient_phone: string;
    booking_time: string;
  }[];
}

interface Doctor {
  _id: string;
  name: string;
  department: string;
  degree: string;
  fees: number;
  slots: Slot[];
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      console.log('Fetching doctors...');
      
      const response = await fetch('/api/doctors');
      console.log('Response status:', response.status);
      
      let data;
      try {
        data = await response.json();
        console.log('Received doctors data:', data);
      } catch (e) {
        console.error('Failed to parse response:', e);
        throw new Error('Failed to parse server response');
      }

      if (!response.ok) {
        throw new Error(data?.error || 'Failed to fetch doctors');
      }

      if (!Array.isArray(data)) {
        console.error('Invalid data format:', data);
        throw new Error('Invalid data received from server');
      }

      // Validate each doctor's ID
      const validDoctors = data.filter(doctor => {
        if (!doctor._id || typeof doctor._id !== 'string') {
          console.error('Invalid doctor ID:', doctor);
          return false;
        }
        return true;
      });

      console.log('Setting doctors state with:', validDoctors);
      setDoctors(validDoctors);
      setError('');
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setError(error instanceof Error ? error.message : 'Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    console.log('Delete requested for doctor with raw ID:', id);

    if (!id || typeof id !== 'string') {
      setError('Invalid doctor ID');
      return;
    }

    const trimmedId = id.trim();
    if (!trimmedId) {
      setError('Doctor ID is missing');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this doctor?')) {
      return;
    }

    setError('');
    try {
      const response = await fetch(`/api/doctors/${encodeURIComponent(trimmedId)}`, {
        method: 'DELETE',
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {
        throw new Error('Failed to parse server response');
      }

      console.log('Delete response:', { status: response.status, data });
      
      if (!response.ok) {
        throw new Error(data?.error || 'Failed to delete doctor');
      }

      // Remove the doctor from the local state
      setDoctors(current => {
        console.log('Removing doctor from list:', id);
        return current.filter(doctor => doctor._id !== id);
      });
      
      // Force a refresh to get the latest data
      await fetchDoctors();
    } catch (error) {
      console.error('Error deleting doctor:', error);
      setError(error instanceof Error ? error.message : 'Failed to delete doctor');
    }
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-600">{error}</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="sm:flex sm:items-center px-6 pt-6">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-800">Doctors</h1>
          <p className="mt-2 text-sm text-gray-600">
            A list of all doctors in the system including their department, degree, and fees.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link
            href="/dashboard/doctors/add"
            className="inline-flex items-center justify-center rounded-lg border border-transparent bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all sm:w-auto"
          >
            Add Doctor
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-col px-6 pb-6">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow-sm ring-1 ring-gray-200 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-700 sm:pl-6">Name</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-700">Department</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-700">Degree</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-700">Fees</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-700">Slots</th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {doctors.map((doctor) => {
                    console.log('Rendering doctor:', {
                      id: doctor._id,
                      idType: typeof doctor._id,
                      name: doctor.name
                    });
                    return (
                      <tr key={doctor._id}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-800 sm:pl-6">
                          {doctor.name}
                          <br/>
                          <span className="text-xs text-gray-500">ID: {doctor._id}</span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600">{doctor.department}</td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600">{doctor.degree}</td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600">₹{doctor.fees}</td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600">{doctor.slots.length} slots</td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <Link
                            href={`/dashboard/doctors/edit/${doctor._id}`}
                            className="text-indigo-600 hover:text-indigo-800 mr-4 transition-colors"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(doctor._id)}
                            className="text-red-600 hover:text-red-800 transition-colors"
                            data-doctorid={doctor._id}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}