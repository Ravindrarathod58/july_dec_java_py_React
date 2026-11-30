import { createContext, useReducer } from "react";
import { initialState, CartReducer } from "./CartReducer";
export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartObj, dispatch] = useReducer(CartReducer, initialState);
  return (
    <CartContext.Provider value={{ cartObj, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
