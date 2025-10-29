import React from 'react';
import Sidebar from '../components/Sidebar';

export default function DoctorDashboard() {
  return (
    <div className="d-flex">
      <Sidebar role="doctor" />
      <div className="p-4 flex-grow-1">
        <h2>🩺 Doctor Dashboard</h2>
        <p>Welcome Doctor! Here you can manage your appointments.</p>
      </div>
    </div>
  );
}
