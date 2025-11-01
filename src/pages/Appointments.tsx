import React, { useState } from 'react';
import { Appointment } from '../types';

const Appointments: React.FC = () => {
  const [appointments] = useState<Appointment[]>([
    {
      id: '1',
      residentId: '1',
      residentName: 'Margaret Smith',
      type: 'Medical Checkup',
      date: '2024-11-02',
      time: '10:00 AM',
      doctor: 'Dr. Sarah Williams',
      status: 'scheduled',
    },
    {
      id: '2',
      residentId: '2',
      residentName: 'Robert Johnson',
      type: 'Blood Test',
      date: '2024-11-02',
      time: '11:30 AM',
      doctor: 'Dr. Sarah Williams',
      status: 'scheduled',
    },
    {
      id: '3',
      residentId: '3',
      residentName: 'Elizabeth Brown',
      type: 'Physical Therapy',
      date: '2024-11-01',
      time: '09:00 AM',
      doctor: 'Therapist Mike',
      status: 'completed',
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Appointments</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          + Schedule Appointment
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {appointment.residentName}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">Type:</span>
                    <p>{appointment.type}</p>
                  </div>
                  <div>
                    <span className="font-medium">Date:</span>
                    <p>{appointment.date}</p>
                  </div>
                  <div>
                    <span className="font-medium">Time:</span>
                    <p>{appointment.time}</p>
                  </div>
                  <div>
                    <span className="font-medium">Provider:</span>
                    <p>{appointment.doctor}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2 ml-4">
                <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded hover:bg-blue-100 text-sm">
                  View
                </button>
                {appointment.status === 'scheduled' && (
                  <>
                    <button className="bg-green-50 text-green-600 px-4 py-2 rounded hover:bg-green-100 text-sm">
                      Complete
                    </button>
                    <button className="bg-red-50 text-red-600 px-4 py-2 rounded hover:bg-red-100 text-sm">
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Appointments;
