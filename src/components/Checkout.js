import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

export default function Checkout({ onClose, total }) {
  const { dispatch } = useCart();
  const [method, setMethod] = useState("telebirr");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const simulatePayment = async () => {
    setLoading(true);
    setSuccess(null);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 1200));

    // Demo: success/failure randomly
    const ok = Math.random() > 0.1;
    setLoading(false);
    setSuccess(ok);

    if (ok) {
      dispatch({ type: "CLEAR_CART" });
    }
  };

  const handlePay = (e) => {
    e.preventDefault();

    // Note: For production use, perform real payment flow:
    // - For PayPal: use server to create order then use paypal SDK on client
    // - For Telebirr/CBE: redirect to provider endpoint or call your server to start transaction and wait for callback.
    // This demo simply simulates a successful payment.
    simulatePayment();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal small" onClick={(e) => e.stopPropagation()}>
        <h3>Checkout</h3>
        <p>
          Total: <strong>${total.toFixed(2)}</strong>
        </p>

        <form onSubmit={handlePay} className="checkout-form">
          <label>
            <input
              type="radio"
              name="method"
              value="telebirr"
              checked={method === "telebirr"}
              onChange={() => setMethod("telebirr")}
            />
            Telebirr
          </label>

          <label>
            <input
              type="radio"
              name="method"
              value="cbe"
              checked={method === "cbe"}
              onChange={() => setMethod("cbe")}
            />
            CBE (Bank Transfer / Card)
          </label>

          <label>
            <input
              type="radio"
              name="method"
              value="paypal"
              checked={method === "paypal"}
              onChange={() => setMethod("paypal")}
            />
            PayPal
          </label>

          <label>
            <input
              type="radio"
              name="method"
              value="other"
              checked={method === "other"}
              onChange={() => setMethod("other")}
            />
            Other / Manual
          </label>

          <div className="checkout-actions">
            <button className="btn" type="submit" disabled={loading}>
              {loading ? "Processing..." : `Pay with ${method}`}
            </button>
            <button
              className="btn btn-outline"
              type="button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>

        {success === true && (
          <div className="pay-success">Payment successful — thank you!</div>
        )}
        {success === false && (
          <div className="pay-fail">
            Payment failed. Try again or choose another method.
          </div>
        )}
      </div>
    </div>
  );
}
