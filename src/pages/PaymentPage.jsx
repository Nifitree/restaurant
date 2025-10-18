import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// --- 1. Import ไลบรารีตัวใหม่ ---
import QRCode from "react-qr-code";

// ... (ส่วน style ทั้งหมดเหมือนเดิม) ...
const paymentCardStyle = {
  backgroundColor: 'white',
  padding: '2rem',
  borderRadius: '8px',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  maxWidth: '400px',
  margin: '2rem auto',
  textAlign: 'center',
};
const titleStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  marginBottom: '1rem',
};
const qrWrapperStyle = {
  // เพิ่ม style ให้ QR Code อยู่กลางและมีพื้นหลังสีขาว
  background: 'white',
  padding: '16px',
  maxWidth: '256px',
  margin: '2rem auto'
};
const redirectMessageStyle = {
  marginTop: '1.5rem',
  color: '#6b7280',
};

function PaymentPage() {
  const [countdown, setCountdown] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prevCount) => prevCount - 1);
    }, 1000);
    const timer = setTimeout(() => {
      navigate('/my-bookings');
    }, 5000);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigate]);

  const mockQrData = "00020101021230600004_..._mock_data_for_promptpay";

  return (
    <div style={paymentCardStyle}>
      <h2 style={titleStyle}>Scan to Pay</h2>
      <p>Please complete the payment to confirm your booking.</p>
      <div style={qrWrapperStyle}>
        {/* --- 2. เรียกใช้งาน Component ตัวใหม่ (ง่ายกว่าเดิมมาก) --- */}
        <QRCode
          value={mockQrData}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
        />
      </div>
      <p>Amount: <strong>THB 200.00</strong> (Deposit)</p>
      <div style={redirectMessageStyle}>
        <p>Redirecting to "My Bookings" in {countdown} seconds...</p>
      </div>
    </div>
  );
}

export default PaymentPage;