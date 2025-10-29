import React, { useEffect, useState } from 'react';
import api from '../services/api'; // your axios instance

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch doctor profiles
  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError('');

      const res = await api.get('/doctor-profiles/doctor');
      console.log('data',res);
      

      setDoctors(res.data); // API now returns all required fields
    } catch (err) {
      setError('Failed to load doctor profiles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Manage Doctor Profiles</h3>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}
      {!loading && doctors.length === 0 && <p>No doctor profiles found.</p>}

      {!loading && doctors.length > 0 && (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>Doctor Name</th>
                <th>Specialty</th>
                <th>License #</th>
                <th>Clinic Address</th>
                <th>Consultation Fee</th>
                <th>Bio</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map(doc => (
                <tr key={doc.id}>
                  <td>{doc.doctor_name}</td>
                  <td>{doc.specialty_name || 'N/A'}</td>
                  <td>{doc.license_number || '-'}</td>
                  <td>{doc.clinic_address || '-'}</td>
                  <td>${doc.consultation_fee || '-'}</td>
                  <td>{doc.bio || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
