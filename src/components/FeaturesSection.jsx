import React from 'react';
import { Link } from 'react-router-dom';
import styles from './FeaturesSection.module.css';

// ข้อมูลจำลองสำหรับจุดเด่น
const features = [
  { title: 'Fresh Ingredients', description: 'We source the finest local ingredients for every dish.' },
  { title: 'Cozy Atmosphere', description: 'Relax and enjoy your meal in our warm and inviting space.' },
  { title: 'Expert Chefs', description: 'Our experienced chefs craft every meal with passion and precision.' },
];

function FeaturesSection() {
  return (
    <section className={styles.featuresSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Why Choose Us?</h2>
        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featureCard}>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
        <div className={styles.ctaContainer}>
          <Link to="/booking" className={styles.ctaButton}>
            Book a Table Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;