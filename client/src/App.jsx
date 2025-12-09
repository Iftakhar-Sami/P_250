import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout'; // <--- Import Layout

import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RequestBlood from './pages/RequestBlood';
import Volunteer from './pages/Volunteer';
import MyRequests from './pages/MyRequests';
import Home from './pages/Home';
import BloodBankProfile from './pages/BloodBankProfile';

function App() {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <BrowserRouter>
      {/* WRAP EVERYTHING IN LAYOUT */}
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/request" element={<RequestBlood />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/my-requests" element={<MyRequests />} />
          <Route path="/blood-bank/:id" element={<BloodBankProfile />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;