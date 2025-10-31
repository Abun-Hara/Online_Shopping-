import React, { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();

const initialState = {
  items: [], // { id, product, qty }
};

function reducer(state, action) {
  switch (action.type) {
    case "INITIALIZE":
      return action.payload;
    case "ADD_ITEM": {
      const { product, qty = 1 } = action.payload;
      const found = state.items.find((i) => i.product.id === product.id);
      if (found) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === product.id ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { product, qty }] };
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.product.id !== action.payload),
      };
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items
          .map((i) =>
            i.product.id === action.payload.id
              ? { ...i, qty: action.payload.qty }
              : i
          )
          .filter((i) => i.qty > 0),
      };
    case "CLEAR_CART":
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("cartState");
      if (raw) {
        dispatch({ type: "INITIALIZE", payload: JSON.parse(raw) });
      }
    } catch (e) {
      /* ignore */
    }
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem("cartState", JSON.stringify(state));
    } catch (e) {
      /* ignore */
    }
  }, [state]);

  const value = { state, dispatch };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
