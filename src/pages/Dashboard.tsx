import React from 'react';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Residents', value: '124', icon: '👥', color: 'bg-blue-500' },
    { label: 'Staff Members', value: '48', icon: '👨‍⚕️', color: 'bg-green-500' },
    { label: 'Appointments Today', value: '12', icon: '📅', color: 'bg-purple-500' },
    { label: 'Available Rooms', value: '8', icon: '🏠', color: 'bg-orange-500' },
  ];

  const recentActivities = [
    { time: '10:30 AM', activity: 'New resident admitted - Room 204', type: 'info' },
    { time: '09:15 AM', activity: 'Medication dispensed to 15 residents', type: 'success' },
    { time: '08:00 AM', activity: 'Staff shift change completed', type: 'info' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} text-white text-3xl p-4 rounded-lg`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 pb-4 border-b last:border-b-0">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-800">{activity.activity}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-blue-50 text-blue-700 p-4 rounded-lg hover:bg-blue-100 transition-colors text-left">
              <div className="text-2xl mb-2">➕</div>
              <div className="font-medium">Add Resident</div>
            </button>
            <button className="bg-green-50 text-green-700 p-4 rounded-lg hover:bg-green-100 transition-colors text-left">
              <div className="text-2xl mb-2">📋</div>
              <div className="font-medium">Schedule Appointment</div>
            </button>
            <button className="bg-purple-50 text-purple-700 p-4 rounded-lg hover:bg-purple-100 transition-colors text-left">
              <div className="text-2xl mb-2">💊</div>
              <div className="font-medium">Medication Log</div>
            </button>
            <button className="bg-orange-50 text-orange-700 p-4 rounded-lg hover:bg-orange-100 transition-colors text-left">
              <div className="text-2xl mb-2">📊</div>
              <div className="font-medium">View Reports</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
