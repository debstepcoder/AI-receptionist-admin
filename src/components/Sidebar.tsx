import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: '📊', label: 'Dashboard' },
    { path: '/residents', icon: '👥', label: 'Residents' },
    { path: '/staff', icon: '👨‍⚕️', label: 'Staff' },
    { path: '/appointments', icon: '📅', label: 'Appointments' },
    { path: '/rooms', icon: '🏠', label: 'Rooms' },
    { path: '/settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <div className="w-64 bg-blue-900 text-white min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Nursing Home</h1>
        <p className="text-sm text-blue-200">Admin Panel</p>
      </div>
      
      <nav>
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-blue-700'
                    : 'hover:bg-blue-800'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
