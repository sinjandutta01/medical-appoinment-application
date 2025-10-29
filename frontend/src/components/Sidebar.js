import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaHome, FaUsers, FaUserShield, FaCalendarAlt, FaClock, 
  FaSignOutAlt, FaNotesMedical, FaHistory, FaStethoscope 
} from 'react-icons/fa';

export default function Sidebar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="d-flex flex-column p-3 bg-dark text-white vh-100" style={{ width: '250px' }}>
      <h4 className="mb-4 text-center">
        🏥 {role.toUpperCase()}
      </h4>

      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mb-2">
          <Link to={`/${role}`} className="nav-link text-white d-flex align-items-center gap-2">
            <FaHome /> Dashboard
          </Link>
        </li>

        {role === 'admin' && (
          <>
            <li className="mb-2">
              <Link to="/manage-users" className="nav-link text-white d-flex align-items-center gap-2">
                <FaUsers /> Manage Users
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/manage-roles" className="nav-link text-white d-flex align-items-center gap-2">
                <FaUserShield /> Manage Roles
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/specialties" className="nav-link text-white d-flex align-items-center gap-2">
                <FaStethoscope /> Specialties
              </Link>
            </li>
            <li className="mb-2">
  <Link to="/create-doctor-profile" className="nav-link text-white d-flex align-items-center gap-2">
    <FaUserShield /> Create Doctor Profile
  </Link>
</li>

            <li className="mb-2">
  <Link to="/manage-doctors" className="nav-link text-white d-flex align-items-center gap-2">
    <FaUserShield /> Manage Doctors
  </Link>
</li>
<li className="mb-2">
      <Link to="/manage-slots" className="nav-link text-white d-flex align-items-center gap-2">
        <FaClock /> Manage Slots
      </Link>
    </li>

          </>
        )}

        {role === 'doctor' && (
          <>
            <li className="mb-2">
              <Link to="/appointments" className="nav-link text-white d-flex align-items-center gap-2">
                <FaCalendarAlt /> Appointments
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/schedule" className="nav-link text-white d-flex align-items-center gap-2">
                <FaClock /> Schedule
              </Link>
            </li>
          </>
        )}

        {role === 'patient' && (
          <>
            <li className="mb-2">
              <Link to="/book" className="nav-link text-white d-flex align-items-center gap-2">
                <FaNotesMedical /> Book Appointment
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/history" className="nav-link text-white d-flex align-items-center gap-2">
                <FaHistory /> History
              </Link>
            </li>
          </>
        )}
      </ul>

      <hr />
      <button className="btn btn-danger w-100 d-flex align-items-center justify-content-center gap-2" onClick={handleLogout}>
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
}
