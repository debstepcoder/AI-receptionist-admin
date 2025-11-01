'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Booking {
  _id: string;
  bookingId: string;
  patient: {
    _id: string;
    name: string;
    phone: string;
  } | null;
  doctor: {
    _id: string;
    name: string;
    department: string;
  } | null;
  slot: {
    date: string;
    time: string;
  };
  status: string;
}

export default function AddReportPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [formData, setFormData] = useState({
    diagnosis: '',
    prescription: '',
    notes: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    // Filter bookings based on search term
    if (searchTerm.trim()) {
      const filtered = bookings.filter(booking => 
        booking.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.patient?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.doctor?.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBookings(filtered);
    } else {
      setFilteredBookings(bookings);
    }
  }, [searchTerm, bookings]);

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/bookings');
      if (!response.ok) throw new Error('Failed to fetch bookings');
      const data = await response.json();
      setBookings(data);
      setFilteredBookings(data);
    } catch (error) {
      setError('Failed to load bookings');
    }
  };

  const handleBookingSelect = (bookingId: string) => {
    const booking = bookings.find(b => b._id === bookingId);
    setSelectedBooking(booking || null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedBooking) {
      setError('Please select a booking');
      return;
    }

    if (!formData.diagnosis.trim()) {
      setError('Diagnosis is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patient: selectedBooking.patient?._id,
          doctor: selectedBooking.doctor?._id,
          booking: selectedBooking._id,
          diagnosis: formData.diagnosis,
          prescription: formData.prescription,
          notes: formData.notes,
          date: formData.date,
        }),
      });

      if (!response.ok) throw new Error('Failed to create report');

      router.push('/dashboard/reports');
      router.refresh();
    } catch (error) {
      setError('Failed to create report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">New Report</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Booking Search and Selection */}
        <div>
          <label htmlFor="bookingSearch" className="block text-sm font-medium text-gray-700 mb-2">
            Search & Select Booking
          </label>
          <input
            type="text"
            id="bookingSearch"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Booking ID, Patient or Doctor name..."
            className="mb-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
          <select
            onChange={(e) => handleBookingSelect(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            required
          >
            <option value="">Select a booking</option>
            {filteredBookings.map((booking) => (
              <option key={booking._id} value={booking._id}>
                {booking.bookingId} - {booking.patient?.name || 'Unknown Patient'} with {booking.doctor?.name || 'Unknown Doctor'} - {new Date(booking.slot.date).toLocaleDateString()} {booking.slot.time}
              </option>
            ))}
          </select>
          {filteredBookings.length === 0 && searchTerm && (
            <p className="mt-1 text-sm text-gray-500">No bookings found matching your search</p>
          )}
        </div>

        {/* Auto-populated Patient and Doctor Info */}
        {selectedBooking && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 bg-gray-50 p-4 rounded-md">
            <div>
              <label className="block text-sm font-medium text-gray-700">Patient</label>
              <div className="mt-1 text-sm text-gray-900">
                <div className="font-semibold">{selectedBooking.patient?.name || 'Unknown'}</div>
                <div className="text-gray-500">{selectedBooking.patient?.phone || 'N/A'}</div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Doctor</label>
              <div className="mt-1 text-sm text-gray-900">
                <div className="font-semibold">{selectedBooking.doctor?.name || 'Unknown'}</div>
                <div className="text-gray-500">{selectedBooking.doctor?.department || 'N/A'}</div>
              </div>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700">
            Report Date
          </label>
          <input
            type="date"
            id="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            required
          />
        </div>

        <div>
          <label htmlFor="diagnosis" className="block text-sm font-medium text-gray-700">
            Diagnosis <span className="text-red-500">*</span>
          </label>
          <textarea
            id="diagnosis"
            rows={3}
            value={formData.diagnosis}
            onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            required
          />
        </div>

        <div>
          <label htmlFor="prescription" className="block text-sm font-medium text-gray-700">
            Prescription
          </label>
          <textarea
            id="prescription"
            rows={3}
            value={formData.prescription}
            onChange={(e) => setFormData({ ...formData, prescription: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
            Additional Notes
          </label>
          <textarea
            id="notes"
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">{error}</div>
        )}

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Report'}
          </button>
        </div>
      </form>
    </div>
  );
}