import React from 'react';
import styles from './TableMap.module.css';

// ข้อมูลโต๊ะทั้งหมดในร้าน (เพื่อแสดงโต๊ะที่ถูกจองด้วย)
const ALL_RESTAURANT_TABLES = [
    { id: 1, table_name: 'T1', capacity: 2 },
    { id: 2, table_name: 'T2', capacity: 2 },
    { id: 3, table_name: 'T3', capacity: 4 },
    { id: 4, table_name: 'T4', capacity: 4 },
    { id: 5, table_name: 'T5', capacity: 6 },
    { id: 6, table_name: 'T6', capacity: 8 },
];


function TableMap({ allTables, onSelectTable }) {
  // สร้าง list ของ ID โต๊ะที่ว่าง
  const availableTableIds = new Set(allTables.map(t => t.id));

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Choose Your Table</h2>
      <div className={styles.map}>
        {ALL_RESTAURANT_TABLES.map((table) => {
          const isAvailable = availableTableIds.has(table.id);
          return (
            <button
              key={table.id}
              className={`${styles.table} ${!isAvailable ? styles.booked : ''}`}
              onClick={() => onSelectTable(table)}
              disabled={!isAvailable}
            >
              <span className={styles.tableNumber}>{table.table_name}</span>
              <span className={styles.tableCapacity}>{table.capacity} Seats</span>
            </button>
          );
        })}
      </div>
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={`${styles.legendColor} ${styles.available}`}></div>
          <span>Available</span>
        </div>
        <div className={styles.legendItem}>
          <div className={`${styles.legendColor} ${styles.booked}`}></div>
          <span>Booked</span>
        </div>
      </div>
    </div>
  );
}

export default TableMap;