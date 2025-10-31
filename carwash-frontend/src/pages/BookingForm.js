import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
const BookingForm = () => {
    const [form, setForm] = useState({
        vehicleType: '',
        vehicleNumber: '',
        serviceType: '',
        bookingDate: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem('token');
        const userId = localStorage.getItem('userId'); // store this at login

        const bookingData = {
            ...form,
            user: { id: userId },
        };

        try {
            await api.post('/api/bookings/create', bookingData, {
                headers: { Authorization: `Bearer ${token}` },
            });

            alert('Booking confirmed!');
            setForm({
                vehicleType: '',
                vehicleNumber: '',
                serviceType: '',
                bookingDate: '',
            });
        } catch (err) {
            console.error(err);
            alert('Booking failed!');
        }
    };
    return (
        <div className="container my-5">
            <div className="card p-4 shadow-lg mx-auto" style={{ maxWidth: '600px' }}>
                <h3 className="text-center mb-4">Book Your Vehicle</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Vehicle Type</label>
                        <select
                            className="form-select"
                            name="vehicleType"
                            value={form.vehicleType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select</option>
                            <option value="Car">Car</option>
                            <option value="Bike">Bike</option>
                            <option value="Truck">Truck</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Vehicle Number</label>
                        <input
                            type="text"
                            className="form-control"
                            name="vehicleNumber"
                            value={form.vehicleNumber}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Service Type</label>
                        <select
                            className="form-select"
                            name="serviceType"
                            value={form.serviceType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select</option>
                            <option value="Exterior Wash">Exterior Wash</option>
                            <option value="Interior Cleaning">Interior Cleaning</option>
                            <option value="Full Service">Full Service</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Booking Date</label>
                        <input
                            type="date"
                            className="form-control"
                            name="bookingDate"
                            value={form.bookingDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Confirm Booking
                    </button>
                </form>
                    <br></br>
                 <button
                type="button"
                className="btn btn-secondary ml-6 w-10"
                onClick={() => window.location.href = '/my-bookings'}
            >
                View My Bookings
            </button>

            </div>
        
           
        </div>
    );
};
export default BookingForm;