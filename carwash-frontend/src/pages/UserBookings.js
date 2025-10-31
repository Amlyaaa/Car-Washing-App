import React, { useEffect, useState } from 'react';
import api from '../api'; // your axios instance

const UserBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get(`/api/bookings/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBookings(res.data);
      } catch (err) {
        console.error(err);
        alert('Error fetching bookings');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [userId, token]);

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p>Loading your bookings...</p>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="text-center mb-4">My Previous Bookings</h3>
      {bookings.length === 0 ? (
        <div className="alert alert-info text-center">No bookings found!</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered text-center">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Vehicle Type</th>
                <th>Vehicle Number</th>
                <th>Service Type</th>
                <th>Booking Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.vehicleType}</td>
                  <td>{booking.vehicleNumber}</td>
                  <td>{booking.serviceType}</td>
                  <td>{booking.bookingDate}</td>
                  <td>
                    <span
                      className={`badge ${
                        booking.status === 'CONFIRMED'
                          ? 'bg-success'
                          : 'bg-secondary'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserBookings;
