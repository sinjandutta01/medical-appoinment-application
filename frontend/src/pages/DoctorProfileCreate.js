import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function DoctorProfileCreate() {
  const [users, setUsers] = useState([]);
  const [specialties, setSpecialties] = useState([]);

  const [formData, setFormData] = useState({
    user_id: '',
    bio: '',
    license_number: '',
    clinic_address: '',
    specialization_id: '',
    consultation_fee: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch users (doctors) and specialties for dropdowns
  useEffect(() => {
    const fetchUsersAndSpecialties = async () => {
      try {
        const [usersRes, specialtiesRes] = await Promise.all([
          api.get('/users?role=doctor'),  // Adjust your backend filter accordingly
          api.get('/specialties')
        ]);
        setUsers(usersRes.data);
        setSpecialties(specialtiesRes.data);
      } catch (err) {
        setError('Failed to load users or specialties');
      }
    };
    fetchUsersAndSpecialties();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await api.post('/doctor-profiles', formData);
      setSuccess('Doctor profile created successfully!');
      setFormData({
        user_id: '',
        bio: '',
        license_number: '',
        clinic_address: '',
        specialization_id: '',
        consultation_fee: ''
      });
    } catch (err) {
      setError('Failed to create doctor profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Create Doctor Profile</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="user_id" className="form-label">Doctor User</label>
          <select
            id="user_id"
            name="user_id"
            className="form-select"
            value={formData.user_id}
            onChange={handleChange}
            required
          >
            <option value="">Select a doctor user</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>{user.full_name} ({user.email})</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="bio" className="form-label">Bio</label>
          <textarea
            id="bio"
            name="bio"
            className="form-control"
            value={formData.bio}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="license_number" className="form-label">License Number</label>
          <input
            type="text"
            id="license_number"
            name="license_number"
            className="form-control"
            value={formData.license_number}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="clinic_address" className="form-label">Clinic Address</label>
          <textarea
            id="clinic_address"
            name="clinic_address"
            className="form-control"
            value={formData.clinic_address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="specialization_id" className="form-label">Specialty</label>
          <select
            id="specialization_id"
            name="specialization_id"
            className="form-select"
            value={formData.specialization_id}
            onChange={handleChange}
            required
          >
            <option value="">Select a specialty</option>
            {specialties.map(spec => (
              <option key={spec.id} value={spec.id}>{spec.name}</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="consultation_fee" className="form-label">Consultation Fee ($)</label>
          <input
            type="number"
            step="0.01"
            id="consultation_fee"
            name="consultation_fee"
            className="form-control"
            value={formData.consultation_fee}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : 'Create Profile'}
        </button>
      </form>
    </div>
  );
}
