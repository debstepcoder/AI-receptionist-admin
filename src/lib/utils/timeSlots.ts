// Generate time slots from 10 AM to 10 PM (12 hours = 12 slots)
export function generateTimeSlots(): string[] {
  const slots: string[] = [];
  
  for (let hour = 10; hour < 22; hour++) {
    const startHour = hour > 12 ? hour - 12 : hour;
    const endHour = hour + 1 > 12 ? hour + 1 - 12 : hour + 1;
    const startPeriod = hour >= 12 ? 'PM' : 'AM';
    const endPeriod = hour + 1 >= 12 ? 'PM' : 'AM';
    
    const startTime = `${startHour}:00 ${startPeriod}`;
    const endTime = `${endHour}:00 ${endPeriod}`;
    
    slots.push(`${startTime} - ${endTime}`);
  }
  
  return slots;
}

// Example output:
// ["10:00 AM - 11:00 AM", "11:00 AM - 12:00 PM", "12:00 PM - 1:00 PM", ..., "9:00 PM - 10:00 PM"]

export const TIME_SLOTS = generateTimeSlots();
