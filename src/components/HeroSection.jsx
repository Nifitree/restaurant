import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link
import styles from './HeroSection.module.css';

function HeroSection() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.heroTitle}>
        Experience the Finest Dining
      </h1>
      <p className={styles.heroSubtitle}>
        NiRestaurant ยินดีต้อนรับ 
      </p>
      {/* 2. เปลี่ยน a เป็น Link และ href เป็น to */}
      <Link to="/booking" className={styles.heroButton}>
        จองร้านได้ที่นี้
      </Link>
    </section>
  );
}

export default HeroSection;