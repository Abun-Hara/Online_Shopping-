import React, { useState, useEffect } from "react";

const PaymentForm = ({ total, items, onPaymentComplete, onClose }) => {
  const [method, setMethod] = useState("");
  const [details, setDetails] = useState({
    phone: "",
    password: "",
    account: "",
    email: "",
  });

  // Seller account details (you can customize these)
  const sellerAccounts = {
    telebirr: "0912345678", // Seller's Telebirr phone number
    cbe: "1234567890123", // Seller's CBE account number
    paypal: "abunus@example.com", // Seller's PayPal email
  };

  // Get dark mode state from body class
  const [isDark, setIsDark] = useState(false);
  
  useEffect(() => {
    const checkDark = () => setIsDark(document.body.classList.contains('dark'));
    checkDark();
    const interval = setInterval(checkDark, 100);
    return () => clearInterval(interval);
  }, []);

  const handlePayment = () => {
    // Validation based on selected method
    if (method === "telebirr" && (!details.phone || !details.password)) {
      alert("Please enter your Telebirr phone number and password.");
      return;
    }

    if (method === "cbe" && !details.account) {
      alert("Please enter your CBE account number.");
      return;
    }

    if (method === "paypal" && !details.email) {
      alert("Please enter your PayPal email.");
      return;
    }

    if (!method) {
      alert("Please select a payment method.");
      return;
    }

    if (window.confirm(`Confirm payment of $${total.toFixed(2)} via ${method}?`)) {
      // Call onPaymentComplete with items for acknowledgment
      onPaymentComplete(items);
    }
  };

  const modalStyles = {
    ...styles.modal,
    background: isDark ? '#1f2937' : '#fff',
    color: isDark ? '#e6eef8' : '#111',
  };

  const inputStyles = {
    ...styles.input,
    background: isDark ? '#374151' : '#fff',
    color: isDark ? '#e6eef8' : '#111',
    borderColor: isDark ? '#4b5563' : '#ccc',
  };

  const selectStyles = {
    ...styles.select,
    background: isDark ? '#374151' : '#fff',
    color: isDark ? '#e6eef8' : '#111',
    borderColor: isDark ? '#4b5563' : '#ccc',
  };

  const sellerInfoStyles = {
    ...styles.sellerInfo,
    background: isDark ? '#374151' : '#f0f0f0',
    color: isDark ? '#e6eef8' : '#333',
    borderColor: isDark ? '#4b5563' : '#ddd',
  };

  return (
    <div style={styles.overlay}>
      <div style={modalStyles}>
        <h3>💳 Payment Form</h3>
        <p><strong>Total Amount: ${total.toFixed(2)}</strong></p>

        <label style={styles.label}>Select Payment Method:</label>
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={selectStyles}
        >
          <option value="">-- Choose Method --</option>
          <option value="telebirr">Telebirr</option>
          <option value="cbe">CBE Bank</option>
          <option value="paypal">PayPal</option>
        </select>

        {/* Show seller account info when method is selected */}
        {method && (
          <div style={sellerInfoStyles}>
            <strong style={styles.sellerLabel}>Send Payment To:</strong>
            {method === "telebirr" && (
              <p style={styles.sellerAccount}>📱 {sellerAccounts.telebirr}</p>
            )}
            {method === "cbe" && (
              <p style={styles.sellerAccount}>🏦 {sellerAccounts.cbe}</p>
            )}
            {method === "paypal" && (
              <p style={styles.sellerAccount}>📧 {sellerAccounts.paypal}</p>
            )}
          </div>
        )}

        {/* Telebirr form */}
        {method === "telebirr" && (
          <div style={styles.formGroup}>
            <label style={styles.label}>Your Telebirr Phone Number:</label>
            <input
              type="text"
              placeholder="📱 Your Phone Number"
              value={details.phone}
              onChange={(e) =>
                setDetails({ ...details, phone: e.target.value })
              }
              style={inputStyles}
              required
            />
            <input
              type="password"
              placeholder="🔑 Your Telebirr Password"
              value={details.password}
              onChange={(e) =>
                setDetails({ ...details, password: e.target.value })
              }
              style={inputStyles}
              required
            />
          </div>
        )}

        {/* CBE form */}
        {method === "cbe" && (
          <div style={styles.formGroup}>
            <label style={styles.label}>Your CBE Account Number:</label>
            <input
              type="text"
              placeholder="🏦 Your CBE Account Number"
              value={details.account}
              onChange={(e) =>
                setDetails({ ...details, account: e.target.value })
              }
              style={inputStyles}
              required
            />
          </div>
        )}

        {/* PayPal form */}
        {method === "paypal" && (
          <div style={styles.formGroup}>
            <label style={styles.label}>Your PayPal Email:</label>
            <input
              type="email"
              placeholder="📧 Your PayPal Email"
              value={details.email}
              onChange={(e) =>
                setDetails({ ...details, email: e.target.value })
              }
              style={inputStyles}
              required
            />
          </div>
        )}

        <button onClick={handlePayment} style={styles.payBtn} disabled={!method}>
          Confirm Payment
        </button>
        <button onClick={onClose} style={styles.cancelBtn}>
          Cancel
        </button>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "350px",
    maxWidth: "90vw",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    marginTop: "10px",
    fontWeight: "500",
  },
  sellerInfo: {
    padding: "12px",
    borderRadius: "8px",
    border: "2px solid #ddd",
    marginTop: "10px",
    marginBottom: "10px",
  },
  sellerLabel: {
    display: "block",
    marginBottom: "8px",
    fontSize: "0.9rem",
  },
  sellerAccount: {
    margin: "8px 0 0 0",
    fontSize: "1.1rem",
    fontWeight: "bold",
  },
  formGroup: {
    marginTop: "10px",
    marginBottom: "10px",
  },
  input: {
    display: "block",
    width: "100%",
    marginBottom: "10px",
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    boxSizing: "border-box",
  },
  select: {
    width: "100%",
    marginBottom: "10px",
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    boxSizing: "border-box",
  },
  payBtn: {
    width: "100%",
    background: "#28a745",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
  },
  cancelBtn: {
    width: "100%",
    background: "gray",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default PaymentForm;
