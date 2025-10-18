import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

function Navbar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.navbar}>
      <div>
        <Link to="/" className={styles.brand}>
          NiRestaurant
        </Link>
      </div>

      {/* --- ↓↓↓ ตรวจสอบให้แน่ใจว่ามี div บล็อกนี้แค่ชุดเดียว ↓↓↓ --- */}
      <div className={styles.menu}>
        <Link to="/">Home</Link>
        <Link to="/booking">Book a Table</Link>
        {currentUser && <Link to="/my-bookings">My Bookings</Link>}
        <Link to="/menu">Menu</Link>
      </div>
      {/* --- ↑↑↑ ตรวจสอบให้แน่ใจว่ามี div บล็อกนี้แค่ชุดเดียว ↑↑↑ --- */}

      <div className={styles.authSection}>
        {currentUser ? (
          <>
            <span className={styles.welcomeText}>Welcome, {currentUser.name}</span>
            <button onClick={handleLogout} className={styles.logoutButton}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className={styles.loginButton}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;