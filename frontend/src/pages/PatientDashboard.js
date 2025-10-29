import React from 'react';
import Sidebar from '../components/Sidebar';

export default function PatientDashboard() {
  return (
    <div className="d-flex">
      <Sidebar role="patient" />
      <div className="p-4 flex-grow-1">
        <h2>🙋 Patient Dashboard</h2>
        <p>Welcome Patient! Book and view your appointments here.</p>
      </div>
    </div>
  );
}
