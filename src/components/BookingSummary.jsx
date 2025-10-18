import React, { useState } from 'react';
import styles from './BookingSummary.module.css';

// Component นี้รับ props 3 อย่าง:
// 1. bookingDetails: object ที่มีข้อมูลทั้งหมด (วัน, เวลา, โต๊ะ)
// 2. onConfirm: ฟังก์ชันที่จะทำงานเมื่อกดยืนยัน
// 3. onBack: ฟังก์ชันที่จะทำงานเมื่อกดกลับไปเลือกโต๊ะใหม่
function BookingSummary({ bookingDetails, onConfirm, onBack }) {
  const [contactPhone, setContactPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactPhone) {
      alert('Please enter your contact phone number.');
      return;
    }
    onConfirm(contactPhone);
  };

  return (
    <div className={styles.summaryCard}>
      <h2 className={styles.title}>Booking Summary</h2>
      <div className={styles.details}>
        <p><strong>Date:</strong> {bookingDetails.date}</p>
        <p><strong>Time:</strong> {bookingDetails.time}</p>
        <p><strong>Guests:</strong> {bookingDetails.guests}</p>
        <p><strong>Table:</strong> {bookingDetails.table.name} ({bookingDetails.table.capacity} Seats)</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="contactPhone">Contact Phone</label>
          <input
            type="tel"
            id="contactPhone"
            placeholder="e.g., 0812345678"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            required
          />
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.backButton} onClick={onBack}>
            Go Back
          </button>
          <button type="submit" className={styles.confirmButton}>
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingSummary;