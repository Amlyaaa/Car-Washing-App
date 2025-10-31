import React from 'react';
import { useNavigate } from 'react-router-dom';
import background from '../assets/carwash-bg.jpg';
import 'bootstrap/dist/css/bootstrap.min.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex flex-column vh-100"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* 🌟 Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark bg-opacity-75 px-4">
        <div className="container-fluid">
          <a
            className="navbar-brand fw-bold fs-4"
            href="#"
            onClick={() => navigate('/')}
          >
            CarWash
          </a>

          <div className="d-flex ms-auto">
            <button
              className="btn btn-primary me-3"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
            <button
              className="btn btn-success"
              onClick={() => navigate('/register')}
            >
              Register
            </button>
          </div>
        </div>
      </nav>

      {/* 🌟 Hero Section */}
      <div className="d-flex flex-column justify-content-center align-items-center flex-grow-1 text-center text-white bg-dark bg-opacity-50">
        <h1 className="display-4 fw-bold mb-3">
          Welcome to Car Wash Booking
        </h1>
        <p className="lead mb-4">
          Fast, Easy & Reliable Car Washing Services
        </p>
        <button
          className="btn btn-warning btn-lg fw-semibold"
          onClick={() => navigate('/booking')}
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
