import React from 'react';
import { useNavigate } from 'react-router-dom';


const BookingConfirmation = () => {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col justify-center items-center h-screen bg-green-50">
            <h1 className="text-3xl font-bold text-green-600 mb-3">Booking Confirmed!</h1>
            <p className="mb-5 text-gray-700">Your vehicle has been successfully booked for washing.</p>
            <button
                onClick={() => navigate('/dashboard')}
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
                Back to Dashboard
            </button>
        </div>
    );
};


export default BookingConfirmation;