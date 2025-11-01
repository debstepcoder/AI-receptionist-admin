'use client';

import { useState } from 'react';
import { TIME_SLOTS } from '@/lib/utils/timeSlots';

interface Slot {
  time: string;
  capacity: number;
  booked: {
    patient_name: string;
    patient_phone: string;
    booking_time: string;
  }[];
}

interface SlotManagerProps {
  slots: Slot[];
  onChange: (slots: Slot[]) => void;
}

export default function SlotManager({ slots, onChange }: SlotManagerProps) {
  const [selectedTime, setSelectedTime] = useState('');
  const [capacity, setCapacity] = useState(5);

  const handleAddSlot = () => {
    if (!selectedTime) {
      alert('Please select a time slot');
      return;
    }

    // Check if slot already exists
    if (slots.some(slot => slot.time === selectedTime)) {
      alert('This time slot already exists');
      return;
    }

    const newSlot: Slot = {
      time: selectedTime,
      capacity: capacity,
      booked: []
    };

    onChange([...slots, newSlot]);
    setSelectedTime('');
    setCapacity(5);
  };

  const handleRemoveSlot = (timeToRemove: string) => {
    onChange(slots.filter(slot => slot.time !== timeToRemove));
  };

  const handleUpdateCapacity = (time: string, newCapacity: number) => {
    onChange(slots.map(slot => 
      slot.time === time ? { ...slot, capacity: newCapacity } : slot
    ));
  };

  // Get available time slots (not already added)
  const availableTimeSlots = TIME_SLOTS.filter(
    timeSlot => !slots.some(slot => slot.time === timeSlot)
  );

  return (
    <div className="space-y-4">
      <div className="border border-gray-200 rounded-lg p-4 bg-gradient-to-br from-indigo-50 to-blue-50">
        <h3 className="text-lg font-medium text-gray-800 mb-4">Add Appointment Slot</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="timeSlot" className="block text-sm font-medium text-gray-700 mb-1">
              Time Slot
            </label>
            <select
              id="timeSlot"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm bg-white"
            >
              <option value="">Select time slot</option>
              {availableTimeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="capacity" className="block text-sm font-medium text-gray-700 mb-1">
              Capacity
            </label>
            <input
              type="number"
              id="capacity"
              min="1"
              max="50"
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleAddSlot}
              className="w-full inline-flex justify-center rounded-lg border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
            >
              Add Slot
            </button>
          </div>
        </div>
      </div>

      {slots.length > 0 && (
        <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Current Appointment Slots</h3>
          <div className="space-y-2">
            {slots.sort((a, b) => {
              const timeA = TIME_SLOTS.indexOf(a.time);
              const timeB = TIME_SLOTS.indexOf(b.time);
              return timeA - timeB;
            }).map((slot) => (
              <div
                key={slot.time}
                className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{slot.time}</div>
                  <div className="text-sm text-gray-600">
                    Capacity: {slot.capacity} | Booked: {slot.booked.length}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={slot.capacity}
                    onChange={(e) => handleUpdateCapacity(slot.time, Number(e.target.value))}
                    className="w-20 rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSlot(slot.time)}
                    className="inline-flex items-center rounded-lg border border-red-300 bg-white px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {slots.length === 0 && (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg border border-gray-200">
          No appointment slots added yet. Add your first slot above.
        </div>
      )}
    </div>
  );
}
