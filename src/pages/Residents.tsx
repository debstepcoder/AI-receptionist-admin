import React, { useState } from 'react';
import { Resident } from '../types';

const Residents: React.FC = () => {
  const [residents] = useState<Resident[]>([
    {
      id: '1',
      name: 'Margaret Smith',
      age: 78,
      room: '101',
      admissionDate: '2024-01-15',
      medicalCondition: 'Alzheimer\'s Disease',
      emergencyContact: 'John Smith (Son)',
      emergencyPhone: '555-0123',
    },
    {
      id: '2',
      name: 'Robert Johnson',
      age: 82,
      room: '102',
      admissionDate: '2024-02-20',
      medicalCondition: 'Diabetes, Heart Disease',
      emergencyContact: 'Mary Johnson (Daughter)',
      emergencyPhone: '555-0124',
    },
    {
      id: '3',
      name: 'Elizabeth Brown',
      age: 75,
      room: '103',
      admissionDate: '2024-03-10',
      medicalCondition: 'Arthritis',
      emergencyContact: 'Tom Brown (Husband)',
      emergencyPhone: '555-0125',
    },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Residents</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          + Add Resident
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Age
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Room
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Medical Condition
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Emergency Contact
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {residents.map((resident) => (
              <tr key={resident.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{resident.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{resident.age}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{resident.room}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-500">{resident.medicalCondition}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-500">
                    {resident.emergencyContact}
                    <br />
                    <span className="text-xs">{resident.emergencyPhone}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                  <button className="text-green-600 hover:text-green-900 mr-3">Edit</button>
                  <button className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Residents;
