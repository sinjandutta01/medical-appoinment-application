import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function ManageSlots() {
  const [doctors, setDoctors] = useState([]); // expects {id, doctor_name}
  const [slots, setSlots] = useState([]);     // expects {id, doctor_id, doctor_name, day_of_week, start_time, end_time}
  const [formData, setFormData] = useState({
    doctor_id: '',
    day_of_week: '',
    start_time: '',
    end_time: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch doctors and slots
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [doctorsRes, slotsRes] = await Promise.all([
          api.get('/doctor-profiles'),      // should return flat {id, doctor_name}
          api.get('/availability-slots')    // should return flat {id, doctor_id, doctor_name, day_of_week, start_time, end_time}
        ]);

        setDoctors(doctorsRes.data);
        setSlots(slotsRes.data);
      } catch (err) {
        setError('Failed to load data');
      }
    };
    fetchData();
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
      if (editingId) {
        await api.put(`/availability-slots/${editingId}`, formData);
        setSuccess('Slot updated successfully!');
      } else {
        await api.post('/availability-slots', formData);
        setSuccess('Slot created successfully!');
      }

      // Refresh slots after save
      const res = await api.get('/availability-slots');
      setSlots(res.data);

      // Reset form
      setFormData({
        doctor_id: '',
        day_of_week: '',
        start_time: '',
        end_time: ''
      });
      setEditingId(null);
    } catch (err) {
      setError('Failed to save slot');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (slot) => {
    setFormData({
      doctor_id: slot.doctor_id,
      day_of_week: slot.day_of_week,
      start_time: slot.start_time,
      end_time: slot.end_time
    });
    setEditingId(slot.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this slot?')) return;
    try {
      await api.delete(`/availability-slots/${id}`);
      setSlots(prev => prev.filter(slot => slot.id !== id));
      setSuccess('Slot deleted successfully!');
    } catch (err) {
      setError('Failed to delete slot');
    }
  };

  return (
    <div className="container mt-4">
      <h3>Manage Doctor Availability Slots</h3>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <label htmlFor="doctor_id" className="form-label">Doctor</label>
          <select
            id="doctor_id"
            name="doctor_id"
            className="form-select"
            value={formData.doctor_id}
            onChange={handleChange}
            required
          >
            <option value="">Select a doctor</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.doctor_name}</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="day_of_week" className="form-label">Day of Week</label>
          <select
            id="day_of_week"
            name="day_of_week"
            className="form-select"
            value={formData.day_of_week}
            onChange={handleChange}
            required
          >
            <option value="">Select a day</option>
            {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="start_time" className="form-label">Start Time</label>
          <input
            type="time"
            id="start_time"
            name="start_time"
            className="form-control"
            value={formData.start_time}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="end_time" className="form-label">End Time</label>
          <input
            type="time"
            id="end_time"
            name="end_time"
            className="form-control"
            value={formData.end_time}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : editingId ? 'Update Slot' : 'Create Slot'}
        </button>
      </form>

      <h5>Existing Slots</h5>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Day</th>
            <th>Start</th>
            <th>End</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {slots.length > 0 ? slots.map(slot => (
            <tr key={slot.id}>
              <td>{slot.doctor_name}</td>
              <td>{slot.day_of_week}</td>
              <td>{slot.start_time}</td>
              <td>{slot.end_time}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(slot)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(slot.id)}>Delete</button>
              </td>
            </tr>
          )) : (
            <tr><td colSpan="5" className="text-center">No slots available</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
