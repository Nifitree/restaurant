import React from 'react';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.info}>
            <h3 className={styles.brand}>NiRestaurant</h3>
            <p>123 Food Street, Bangkok, Thailand</p>
            <p>Email: contact@restaurant.com</p>
            <p>Phone: (123) 456-7890</p>
          </div>
          <div className={styles.map}>
            {/* --- ↓↓↓ แก้ไขส่วนนี้ทั้งหมด ↓↓↓ --- */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7407.1478952066445!2d100.6129622348877!3d13.771084600000007!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29f002c085ec9%3A0x51d64996a6c148b0!2zTUFEQSBTSEFCVS1NQUxBIEhBTEFMIOC4oeC4suC4lOC4siDguIrguLLguJrguLkt4Lir4Lih4LmI4Liy4Lil4LmI4Liy4Liu4Liy4Lil4Liy4Lil!5e1!3m2!1sth!2sth!4v1760679666976!5m2!1sth!2sth"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            {/* --- ↑↑↑ แก้ไขส่วนนี้ทั้งหมด ↑↑↑ --- */}
          </div>
        </div>
        <div className={styles.copyright}>
          © {new Date().getFullYear()} RestaurantName. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;