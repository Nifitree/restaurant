import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import BookingForm from '../components/BookingForm';
import TableMap from '../components/TableMap';
import BookingSummary from '../components/BookingSummary';
import LoadingSpinner from '../components/LoadingSpinner';
import PreOrderMenu from '../components/PreOrderMenu'; // Import ใหม่

function BookingPage() {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [bookingStep, setBookingStep] = useState(1);
    const [bookingData, setBookingData] = useState(null);
    const [availableTables, setAvailableTables] = useState([]);
    const [selectedTable, setSelectedTable] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [newBookingId, setNewBookingId] = useState(null); // State ใหม่สำหรับเก็บ ID การจอง

    const handleFormSubmit = async (data) => {
        setIsLoading(true);
        setBookingData(data);
        try {
            const response = await axios.get(
                'http://localhost/restaurant-backend/api/check_availability.php', {
                    params: { date: data.date, time: data.time }
                }
            );
            setAvailableTables(response.data);
            setBookingStep(2);
        } catch (error) {
            console.error('Error fetching available tables:', error);
            alert('Could not fetch tables. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleTableSelect = (table) => {
        setSelectedTable(table);
        setBookingStep(3);
    };

    const handleGoBack = () => {
        setSelectedTable(null);
        setBookingStep(2);
    };

    const handleConfirmBooking = async (contactPhone) => {
        if (!currentUser) {
            alert("Please log in to make a booking.");
            navigate('/login');
            return;
        }

        const finalBookingDetails = {
            userId: currentUser.id,
            table_id: selectedTable.id,
            booking_date: bookingData.date,
            booking_time: bookingData.time,
            num_guests: bookingData.guests,
            contact_phone: contactPhone,
        };

        try {
            const response = await axios.post(
                'http://localhost/restaurant-backend/api/create_booking.php',
                finalBookingDetails
            );
            setNewBookingId(response.data.bookingId); // เก็บ ID การจองที่ได้กลับมา
            setBookingStep(4); // ไปยังขั้นตอนสั่งอาหาร
        } catch (error) {
            console.error('Failed to create booking:', error);
            alert(error.response?.data?.error || 'Could not create booking. Please try again.');
        }
    };

    const handleOrderSubmit = async (cartItems) => {
        try {
            await axios.post('http://localhost/restaurant-backend/api/create_order.php', {
                booking_id: newBookingId,
                items: cartItems
            });
            navigate('/payment');
        } catch (error) {
            console.error('Failed to create order:', error);
            alert('Could not save your order. Please try again.');
        }
    };

    const renderStep = () => {
        if (isLoading) return <LoadingSpinner />;
        switch (bookingStep) {
            case 1:
                return <BookingForm onSubmit={handleFormSubmit} />;
            case 2:
                return <TableMap allTables={availableTables} onSelectTable={handleTableSelect} />;
            case 3:
                return <BookingSummary
                    bookingDetails={{ ...bookingData, table: selectedTable }}
                    onConfirm={handleConfirmBooking}
                    onBack={handleGoBack}
                />;
            case 4:
                return <PreOrderMenu onSubmit={handleOrderSubmit} onSkip={() => navigate('/payment')} />;
            default:
                return <BookingForm onSubmit={handleFormSubmit} />;
        }
    };

    return (
        <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem' }}>
                Book Your Table
            </h1>
            {renderStep()}
        </div>
    );
}
export default BookingPage;