// import React from 'react';
// import { useNavigate } from 'react-router-dom';


// const Dashboard = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     navigate('/login');
//   };

//   return (
//     <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
//       <div className="text-center">
//         <h1 className="mb-4 fw-bold text-primary">
//           Welcome to Car Wash Booking
//         </h1>
//         <div>
//           <button
//             className="btn btn-primary btn-lg me-3"
//             onClick={() => navigate('/book')}
//           >
//             🚗 Book a Vehicle
//           </button>
//           <button
//             className="btn btn-danger btn-lg"
//             onClick={handleLogout}
//           >
//             🔒 Logout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };


// export default Dashboard;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css'; // 👈 Add this CSS file

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="glass-card text-center">
        <h1 className="fw-bold mb-3 text-light">🚘 Car Wash Booking</h1>
        <p className="text-light mb-4 fs-5">
          Keep your car shining! Manage your bookings easily.
        </p>
        <div>
          <button
            className="btn btn-primary btn-lg me-3 px-4 py-2 shadow-sm"
            onClick={() => navigate('/book')}
          >
            🧽 Book a Wash
          </button>
          <button
            className="btn btn-outline-light btn-lg px-4 py-2"
            onClick={handleLogout}
          >
            🔒 Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
