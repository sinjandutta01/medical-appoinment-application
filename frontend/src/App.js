import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Loader from './components/Loader';
import { LoadingProvider, useLoading } from './context/LoadingContext';
import Specialties from './pages/Specialties';
import ManageDoctors from './pages/ManageDoctors';
import DoctorProfileCreate from './pages/DoctorProfileCreate';
import ManageSlots from './pages/ManageSlots';

function AppContent() {
  const { loading } = useLoading();
  return (
    <>
      {loading && <Loader />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        {/* New route for managing specialties */}
        <Route path="/specialties" element={<Specialties/>} />
        <Route path="/create-doctor-profile" element={<DoctorProfileCreate />} />

        <Route path="/manage-doctors" element={<ManageDoctors />} />
        <Route path="/manage-slots" element={<ManageSlots/>} />


      </Routes>
    </>
  );
}

function App() {
  return (
    <LoadingProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </LoadingProvider>
  );
}

export default App;
