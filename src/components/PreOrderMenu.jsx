import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './PreOrderMenu.module.css';

function PreOrderMenu({ onSubmit, onSkip }) {
    const [menus, setMenus] = useState([]);
    const [cart, setCart] = useState([]);
    // 1. เพิ่ม state สำหรับเก็บคำค้นหา
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        axios.get('http://localhost/restaurant-backend/api/get_menus.php')
            .then(res => setMenus(res.data))
            .catch(err => console.error(err));
    }, []);

    const addToCart = (item) => { /* ... โค้ดส่วนนี้เหมือนเดิม ... */ };
    const removeFromCart = (itemId) => { /* ... โค้ดส่วนนี้เหมือนเดิม ... */ };

    // --- ส่วนของโค้ด addToCart และ removeFromCart (คัดลอกจากโค้ดเดิมมาวางได้เลย) ---
    const addToCart_full = (item) => {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
            setCart(cart.map(cartItem =>
                cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
            ));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
    };
    const removeFromCart_full = (itemId) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(cartItem => cartItem.id === itemId);
            if (existingItem.quantity > 1) {
                return prevCart.map(cartItem =>
                    cartItem.id === itemId ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem
                );
            } else {
                return prevCart.filter(cartItem => cartItem.id !== itemId);
            }
        });
    };
    // -------------------------------------------------------------------------


    // 2. กรองเมนูตามคำค้นหา (แบบไม่สนตัวพิมพ์เล็ก/ใหญ่)
    const filteredMenus = menus.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className={styles.container}>
            <div className={styles.menuSection}>
                <h2>Pre-order Menu</h2>

                {/* 3. เพิ่ม input สำหรับค้นหา */}
                <div className={styles.searchBar}>
                    <input
                        type="text"
                        placeholder="Search menu..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className={styles.menuGrid}>
                    {/* 4. ใช้เมนูที่กรองแล้ว (filteredMenus) มาแสดงผล */}
                    {filteredMenus.map(item => (
                        <div key={item.id} className={styles.menuItem}>
                            <div>
                                <h4>{item.name}</h4>
                                <p>฿{item.price}</p>
                            </div>
                            <button onClick={() => addToCart_full(item)} className={styles.addButton}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
            <div className={styles.cartSection}>
                <h3>Your Order</h3>
                {cart.length === 0 ? <p>Your cart is empty.</p> : (
                    <ul>
                        {cart.map(item => (
                            <li key={item.id} className={styles.cartItem}>
                                <div className={styles.cartItemInfo}>
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>฿{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                                <button onClick={() => removeFromCart_full(item.id)} className={styles.removeButton}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                                    </svg>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                <h4>Total: ฿{total.toFixed(2)}</h4>
                <div className={styles.actions}>
                    <button onClick={onSkip} className={styles.skipButton}>Skip & Pay Deposit</button>
                    <button onClick={() => onSubmit(cart)} disabled={cart.length === 0} className={styles.confirmButton}>Confirm Order & Pay</button>
                </div>
            </div>
        </div>
    );
}

export default PreOrderMenu;