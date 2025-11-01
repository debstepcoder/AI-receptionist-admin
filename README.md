# Nursing Home Admin - AI Receptionist

A comprehensive admin panel for managing nursing home operations, including residents, staff, appointments, rooms, and more.

## Features

- 📊 **Dashboard** - Overview of key metrics and recent activities
- 👥 **Residents Management** - Track and manage resident information
- 👨‍⚕️ **Staff Management** - Manage staff members and their schedules
- 📅 **Appointments** - Schedule and track medical appointments
- 🏠 **Room Management** - Monitor room availability and status
- ⚙️ **Settings** - Configure facility information and preferences

## Tech Stack

- **React 19** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/debstepcoder/AI-receptionist-admin.git
cd AI-receptionist-admin
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Login

The application has a demo login page. Use any email and password to access the admin panel.

### Navigation

Use the sidebar to navigate between different sections:
- Dashboard for an overview
- Residents to manage nursing home residents
- Staff to manage employees
- Appointments to schedule and track visits
- Rooms to monitor room status
- Settings to configure the application

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Layout.tsx   # Main layout with sidebar
│   └── Sidebar.tsx  # Navigation sidebar
├── pages/           # Page components
│   ├── Dashboard.tsx
│   ├── Residents.tsx
│   ├── Staff.tsx
│   ├── Appointments.tsx
│   ├── Rooms.tsx
│   ├── Settings.tsx
│   └── Login.tsx
├── types/           # TypeScript type definitions
│   └── index.ts
├── App.tsx          # Main app component with routing
├── main.tsx         # Application entry point
└── index.css        # Global styles with Tailwind
```

## License

ISC
