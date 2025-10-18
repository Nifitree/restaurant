import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import styles from '../components/MenuPage.module.css';

function MenuPage() {
  const [menus, setMenus] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const response = await axios.get('http://localhost/restaurant-backend/api/get_menus.php');
        setMenus(response.data);
      } catch (error) {
        console.error("Error fetching menus:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMenus();
  }, []);

  const filteredMenus = menus.filter(menu =>
    menu.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className={styles.menuContainer}>
      <h1 className={styles.title}>Our Menu</h1>
      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search for a dish..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className={styles.menuGrid}>
        {filteredMenus.map(menu => (
          <div key={menu.id} className={styles.menuCard}>
            {/* <img src={menu.image_url} alt={menu.name} className={styles.menuImage} /> */}
            <div className={styles.menuInfo}>
              <h3 className={styles.menuName}>{menu.name}</h3>
              <p className={styles.menuDesc}>{menu.description}</p>
              <p className={styles.menuPrice}>฿{menu.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MenuPage;