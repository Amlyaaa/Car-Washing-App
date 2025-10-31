import logo from './logo.svg';
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BookingForm from './pages/BookingForm';
import BookingConfirmation from './pages/BookingConfirmation';
import PrivateRoute from './components/PrivateRoute';
import LandingPage from './pages/LandingPage';
import UserBookings from './pages/UserBookings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/my-bookings" element={<UserBookings />} />
        <Route
          path="/dashboard"
          element={<PrivateRoute><Dashboard /></PrivateRoute>}
        />
        <Route
          path="/book"
          element={<PrivateRoute><BookingForm /></PrivateRoute>}
        />
        <Route
          path="/confirmation"
          element={<PrivateRoute><BookingConfirmation /></PrivateRoute>}
        />
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
