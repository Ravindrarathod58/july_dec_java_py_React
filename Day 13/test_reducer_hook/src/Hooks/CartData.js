import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function useCart() {
  const { cartObj, dispatch } = useContext(CartContext);

  return { cartObj, dispatch };
}
export { useCart };
