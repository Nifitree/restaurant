import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import BookingCard from '../components/BookingCard';
import LoadingSpinner from '../components/LoadingSpinner';
import styles from './MyBookingsPage.module.css';

function MyBookingsPage() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    if (!currentUser) {
      setIsLoading(false);
      return;
    }

    const fetchBookings = async () => {
      setIsLoading(true); // เริ่มหมุนก่อน fetch
      try {
        const response = await axios.get(
          'http://localhost/restaurant-backend/api/get_my_bookings.php', {
            params: { user_id: currentUser.id }
          }
        );
        // ตรวจสอบให้แน่ใจว่า response.data เป็น array เสมอ
        setBookings(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error('Error fetching bookings:', error);
        setBookings([]); // ถ้า error ให้เป็น array ว่าง
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [currentUser]);

  const today = new Date();
  today.setHours(0, 0, 0, 0); // ตั้งเวลาเป็นเที่ยงคืนเพื่อเปรียบเทียบเฉพาะวันที่

  const upcomingBookings = bookings.filter(b => b.status === 'confirmed' && new Date(b.booking_date) >= today);
  const pastBookings = bookings.filter(b => b.status !== 'confirmed' || new Date(b.booking_date) < today);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!currentUser) {
    return <p style={{ textAlign: 'center' }}>Please log in to see your bookings.</p>;
  }

  return (
    <div>
      <h1 className={styles.title}>My Bookings</h1>
      <div className={styles.tabs}>
        <button className={activeTab === 'upcoming' ? styles.activeTab : ''} onClick={() => setActiveTab('upcoming')}>
          Upcoming ({upcomingBookings.length})
        </button>
        <button className={activeTab === 'past' ? styles.activeTab : ''} onClick={() => setActiveTab('past')}>
          Past ({pastBookings.length})
        </button>
      </div>
      <div className={styles.bookingList}>
        {bookings.length === 0 && <p style={{ textAlign: 'center' }}>You have no bookings yet.</p>}
        {activeTab === 'upcoming' && upcomingBookings.map(booking => <BookingCard key={booking.id} booking={booking} />)}
        {activeTab === 'past' && pastBookings.map(booking => <BookingCard key={booking.id} booking={booking} />)}
      </div>
    </div>
  );
}

export default MyBookingsPage;