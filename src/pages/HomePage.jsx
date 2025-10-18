import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection'; // 1. Import

function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection /> {/* 2. เพิ่ม Component ที่นี่ */}
    </div>
  );
}

export default HomePage;