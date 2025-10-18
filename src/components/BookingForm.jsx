import React, { useState } from 'react';
import styles from './BookingForm.module.css';

// การเปลี่ยนแปลงที่ 1: เพิ่ม { onSubmit } ตรงนี้
function BookingForm({ onSubmit }) {
  // ใช้ useState เพื่อสร้าง state สำหรับเก็บข้อมูลในฟอร์ม
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '18:00', // กำหนดค่าเริ่มต้น
    guests: 2,   // กำหนดค่าเริ่มต้น
  });

  // ฟังก์ชันที่จะทำงานทุกครั้งที่ผู้ใช้กรอกข้อมูล
  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  // การเปลี่ยนแปลงที่ 2: แก้ไขข้างในฟังก์ชันนี้
  const handleSubmit = (e) => {
    e.preventDefault(); // ป้องกันไม่ให้หน้าเว็บโหลดใหม่
    onSubmit(bookingData); // เรียกใช้ฟังก์ชันที่แม่ส่งมา พร้อมส่งข้อมูลกลับไป
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="date">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={bookingData.date}
          onChange={handleChange}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="time">Time</label>
        <select
          id="time"
          name="time"
          value={bookingData.time}
          onChange={handleChange}
          required
        >
          <option>17:00</option>
          <option>18:00</option>
          <option>19:00</option>
          <option>20:00</option>
          <option>21:00</option>
        </select>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="guests">Number of Guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={bookingData.guests}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className={styles.submitButton}>
        Find a Table
      </button>
    </form>
  );
}

export default BookingForm;