import React, { useState } from 'react';
import { Room } from '../types';

const Rooms: React.FC = () => {
  const [rooms] = useState<Room[]>([
    {
      id: '1',
      number: '101',
      floor: 1,
      type: 'Single',
      capacity: 1,
      occupied: 1,
      status: 'occupied',
    },
    {
      id: '2',
      number: '102',
      floor: 1,
      type: 'Single',
      capacity: 1,
      occupied: 1,
      status: 'occupied',
    },
    {
      id: '3',
      number: '103',
      floor: 1,
      type: 'Single',
      capacity: 1,
      occupied: 1,
      status: 'occupied',
    },
    {
      id: '4',
      number: '201',
      floor: 2,
      type: 'Double',
      capacity: 2,
      occupied: 0,
      status: 'available',
    },
    {
      id: '5',
      number: '202',
      floor: 2,
      type: 'Single',
      capacity: 1,
      occupied: 0,
      status: 'maintenance',
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'occupied':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Room Management</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          + Add Room
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {rooms.map((room) => (
          <div
            key={room.id}
            className={`bg-white rounded-lg shadow p-6 border-2 ${getStatusColor(room.status)}`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl font-bold text-gray-800">
                {room.number}
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(room.status)}`}>
                {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Floor:</span>
                <span className="font-medium">{room.floor}</span>
              </div>
              <div className="flex justify-between">
                <span>Type:</span>
                <span className="font-medium">{room.type}</span>
              </div>
              <div className="flex justify-between">
                <span>Capacity:</span>
                <span className="font-medium">{room.capacity}</span>
              </div>
              <div className="flex justify-between">
                <span>Occupied:</span>
                <span className="font-medium">{room.occupied}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t">
              <button className="w-full bg-blue-50 text-blue-600 py-2 rounded hover:bg-blue-100 text-sm">
                Manage Room
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
