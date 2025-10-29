import React, { useEffect, useState } from 'react';
import api from '../services/api'; // your axios instance

export default function Specialties() {
  const [specialties, setSpecialties] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchSpecialties = async () => {
    try {
      setLoading(true);
      const res = await api.get('/specialties');
      setSpecialties(res.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load specialties');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpecialties();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Please enter a specialty name');

    try {
      setLoading(true);
      await api.post('/specialties', { name });
      setName('');
      fetchSpecialties();
    } catch (err) {
      alert('Failed to add specialty');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this specialty?')) return;

    try {
      setLoading(true);
      await api.delete(`/specialties/${id}`);
      fetchSpecialties();
    } catch (err) {
      alert('Failed to delete specialty');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Manage Specialties</h3>

      <form onSubmit={handleAdd} className="mb-3 d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="New Specialty Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          Add
        </button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      <ul className="list-group">
        {specialties.map((spec) => (
          <li key={spec.id} className="list-group-item d-flex justify-content-between align-items-center">
            {spec.name}
            <button
              className="btn btn-sm btn-danger"
              onClick={() => handleDelete(spec.id)}
              disabled={loading}
            >
              Delete
            </button>
          </li>
        ))}
        {specialties.length === 0 && !loading && <p>No specialties found.</p>}
      </ul>
    </div>
  );
}
