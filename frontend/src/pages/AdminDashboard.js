import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function AdminDashboard() {
  return (
    <div className="d-flex">
      <Sidebar role="admin" />
      <div className="p-4 flex-grow-1">
        <h2>👑 Admin Dashboard</h2>
        <p>Welcome, Admin! You can manage everything here.</p>

        <div className="row g-4 mt-4">
          <div className="col-md-4">
            <Link to="/manage-users" className="text-decoration-none">
              <div className="card text-white bg-primary h-100">
                <div className="card-body">
                  <h5 className="card-title">Manage Users</h5>
                  <p className="card-text">Add, edit or remove doctors and patients.</p>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-md-4">
            <Link to="/manage-roles" className="text-decoration-none">
              <div className="card text-white bg-success h-100">
                <div className="card-body">
                  <h5 className="card-title">Manage Roles</h5>
                  <p className="card-text">Control system roles like admin, doctor, patient.</p>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-md-4">
            <Link to="/specialties" className="text-decoration-none">
              <div className="card text-white bg-warning h-100">
                <div className="card-body">
                  <h5 className="card-title">Specialties</h5>
                  <p className="card-text">Manage doctor specialties.</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
