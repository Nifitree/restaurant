import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext'; // ตรวจสอบว่า import ถูกต้อง
import styles from '../components/AuthForm.module.css';

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth(); // การเปลี่ยนแปลงที่ 1

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost/restaurant-backend/api/login.php',
        formData
      );

      // --- ↓↓↓ การเปลี่ยนแปลงที่ 2 อยู่ตรงนี้ ↓↓↓ ---
      login(response.data.user);
      // --- ↑↑↑ การเปลี่ยนแปลงที่ 2 อยู่ตรงนี้ ↑↑↑ ---

      alert(response.data.message);
      navigate('/my-bookings');

    } catch (error) {
      console.error('Login failed:', error);
      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert('Network Error: Could not connect to the server.');
      }
    }
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <h2>Login</h2>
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
        <button type="submit" className={styles.submitButton}>Login</button>
        <p className={styles.switchText}>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;