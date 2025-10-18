import React, { createContext, useState, useContext } from 'react';

// 1. สร้าง Context object
const AuthContext = createContext(null);

// 2. สร้าง "Provider" Component ที่จะทำหน้าที่ "ห่อ" แอปของเรา
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  // ฟังก์ชันสำหรับ Login: รับข้อมูล user แล้วเก็บไว้ใน state
  const login = (userData) => {
    setCurrentUser(userData);
    // ในอนาคต เราจะเก็บข้อมูลนี้ใน localStorage เพื่อให้ login ค้างไว้ได้
  };

  // ฟังก์ชันสำหรับ Logout: เคลียร์ข้อมูล user
  const logout = () => {
    setCurrentUser(null);
  };

  // ส่งค่าทั้งหมด (currentUser, login, logout) ให้กับ Component ลูก
  const value = { currentUser, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3. สร้าง Custom Hook เพื่อให้เรียกใช้งานได้ง่ายๆ
export function useAuth() {
  return useContext(AuthContext);
}