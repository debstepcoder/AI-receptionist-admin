import React, { useState } from 'react';
import { Staff } from '../types';

const StaffPage: React.FC = () => {
  const [staff] = useState<Staff[]>([
    {
      id: '1',
      name: 'Dr. Sarah Williams',
      role: 'Physician',
      department: 'Medical',
      email: 'sarah.w@nursinghome.com',
      phone: '555-1001',
      shift: 'Day',
    },
    {
      id: '2',
      name: 'James Miller',
      role: 'Nurse',
      department: 'Nursing',
      email: 'james.m@nursinghome.com',
      phone: '555-1002',
      shift: 'Night',
    },
    {
      id: '3',
      name: 'Linda Davis',
      role: 'Care Assistant',
      department: 'Care',
      email: 'linda.d@nursinghome.com',
      phone: '555-1003',
      shift: 'Day',
    },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Staff Members</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          + Add Staff Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff.map((member) => (
          <div key={member.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                {member.name.charAt(0)}
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                member.shift === 'Day' ? 'bg-yellow-100 text-yellow-800' : 'bg-indigo-100 text-indigo-800'
              }`}>
                {member.shift} Shift
              </span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-800 mb-1">{member.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{member.role} - {member.department}</p>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center">
                <span className="mr-2">📧</span>
                {member.email}
              </div>
              <div className="flex items-center">
                <span className="mr-2">📞</span>
                {member.phone}
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t flex space-x-2">
              <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded hover:bg-blue-100 text-sm">
                View Profile
              </button>
              <button className="flex-1 bg-gray-50 text-gray-600 py-2 rounded hover:bg-gray-100 text-sm">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffPage;
