import React from 'react';
import styles from './BookingCard.module.css';

function BookingCard({ booking }) {
  // ใช้ชื่อ property ให้ตรงกับที่ได้จาก API
  const { booking_date, booking_time, num_guests, table_name, status } = booking;

  // ตรวจสอบสถานะและวันที่
  const isPast = status !== 'confirmed' || new Date(booking_date) < new Date();

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.date}>{new Date(booking_date).toDateString()}</span>
        <span className={`${styles.status} ${styles[status]}`}>{status}</span>
      </div>
      <div className={styles.body}>
        <p><strong>Time:</strong> {booking_time}</p>
        <p><strong>Table:</strong> {table_name} ({num_guests} Guests)</p>
      </div>
      {isPast && status === 'completed' && (
         <div className={styles.footer}>
            <button className={styles.reviewButton}>Write a Review</button>
         </div>
      )}
    </div>
  );
}

export default BookingCard;