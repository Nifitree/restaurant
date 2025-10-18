import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from '../components/AuthForm.module.css';

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost/restaurant-backend/api/register.php',
        formData
      );

      alert(response.data.message);
      navigate('/login');

    } catch (error) {
      // --- ↓↓↓ แก้ไขแค่ส่วนนี้ ↓↓↓ ---
      console.error('Registration failed:', error);
      if (error.response) {
        // ถ้า Server ตอบกลับมาพร้อมกับ error (เช่น อีเมลซ้ำ)
        alert(error.response.data.error);
      } else {
        // ถ้าเป็น Network Error (เช่น CORS)
        alert('Network Error: Could not connect to the server. Please check your connection or XAMPP status.');
      }
      // --- ↑↑↑ แก้ไขแค่ส่วนนี้ ↑↑↑ ---
    }
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <h2>Register</h2>
        <div className={styles.formGroup}>
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className={styles.submitButton}>Register</button>
        <p className={styles.switchText}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;