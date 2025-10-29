import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      
      <div className="container my-5 text-center">
        <h1 className="mb-3">Welcome to HealthCare 🏥</h1>
        <p className="lead mb-4">
          Book appointments easily, manage schedules, and connect with top doctors.
        </p>
        <div>
          <Link to="/login" className="btn btn-primary me-2">Login</Link>
          <Link to="/register" className="btn btn-success">Sign Up</Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
