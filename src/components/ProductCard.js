import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const [open, setOpen] = useState(false);

  const addToCart = (qty = 1) => {
    dispatch({ type: "ADD_ITEM", payload: { product, qty } });
    window.confirm(`${product.name} added to cart`);
  };

  return (
    <>
      <div className="card">
        <img src={product.image} alt={product.name} className="card-img" />
        <div className="card-body">
          <h3>{product.name}</h3>
          <p className="muted">${product.price}</p>
          <div className="card-actions">
            <button className="btn" onClick={() => setOpen(true)}>
              Shop Now
            </button>
            <button className="btn btn-outline" onClick={() => addToCart(1)}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <img src={product.image} alt={product.name} className="modal-img" />
            <div className="modal-body">
              <h2>{product.name}</h2>
              <p className="muted">${product.price}</p>
              <p>{product.description || "No description provided."}</p>
              <div className="modal-actions">
                <button
                  className="btn"
                  onClick={() => {
                    addToCart(1);
                    setOpen(false);
                  }}
                >
                  Add to Cart
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
