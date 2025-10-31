import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import PaymentForm from "./PaymentForm";
import "./Cart.css";

const Cart = () => {
  const { state, dispatch } = useCart();
  const [showPayment, setShowPayment] = useState(false);
  const [completedTransaction, setCompletedTransaction] = useState(null);
  
  // Items are stored as { product, qty } in the context
  const items = state.items || [];
  
  // Calculate total correctly: price * quantity for each item
  const total = items.reduce((sum, item) => {
    return sum + (item.product.price * item.qty);
  }, 0);

  const removeFromCart = (productId) => {
    dispatch({ type: "REMOVE_ITEM", payload: productId });
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
    } else {
      dispatch({ type: "UPDATE_QTY", payload: { id: productId, qty: newQty } });
    }
  };

  const handlePaymentComplete = (purchasedItems) => {
    // Store transaction details before clearing cart
    const transactionDetails = {
      items: purchasedItems.map(item => ({
        name: item.product.name,
        qty: item.qty,
        price: item.product.price,
      })),
      total: total,
      timestamp: new Date().toLocaleString(),
    };
    
    // Clear the cart
    dispatch({ type: "CLEAR_CART" });
    
    // Show acknowledgment
    setCompletedTransaction(transactionDetails);
    setShowPayment(false);
  };

  // Show acknowledgment if transaction completed
  if (completedTransaction) {
    return (
      <div className="cart">
        <div className="acknowledgment">
          <div className="ack-header">
            <h2>✅ Transaction Completed!</h2>
          </div>
          <div className="ack-body">
            <p className="ack-text">Your Transaction is completed for:</p>
            <ul className="ack-items">
              {completedTransaction.items.map((item, index) => (
                <li key={index}>
                  Item {index + 1}: {item.name} (Qty: {item.qty}) - ${(item.price * item.qty).toFixed(2)}
                </li>
              ))}
            </ul>
            <div className="ack-total">
              <strong>Total: ${completedTransaction.total.toFixed(2)}</strong>
            </div>
            <div className="ack-thanks">
              <p>Thanks for Using Abunus's Shopping!</p>
            </div>
          </div>
          <button 
            className="btn" 
            onClick={() => setCompletedTransaction(null)}
            style={{ marginTop: "20px" }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>🛒 Cart</h2>
      
      {items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <div key={item.product.id} className="cart-item">
                <img src={item.product.image} alt={item.product.name} />
                <div className="ci-body">
                  <h4>{item.product.name}</h4>
                  <p className="muted">${item.product.price.toFixed(2)}</p>
                  <div className="qty-controls">
                    <button 
                      className="btn btn-outline"
                      onClick={() => updateQuantity(item.product.id, item.qty - 1)}
                    >
                      -
                    </button>
                    <span>Qty: {item.qty}</span>
                    <button 
                      className="btn btn-outline"
                      onClick={() => updateQuantity(item.product.id, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="ci-actions">
                  <p>${(item.product.price * item.qty).toFixed(2)}</p>
                  <button
                    className="btn btn-danger"
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ${total.toFixed(2)}</h3>
          </div>

          <div className="cart-buttons">
            <button className="btn" onClick={() => setShowPayment(true)}>
              Proceed to Payment
            </button>
          </div>
        </>
      )}

      {/* Payment Form Modal */}
      {showPayment && (
        <PaymentForm 
          total={total} 
          items={items}
          onPaymentComplete={handlePaymentComplete}
          onClose={() => setShowPayment(false)} 
        />
      )}
    </div>
  );
};

export default Cart;
