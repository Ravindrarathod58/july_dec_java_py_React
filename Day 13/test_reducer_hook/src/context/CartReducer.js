const initialState = {
  cart: [],
};

function CartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      const isPresent = state.cart.find(
        (item) => item.id === action.payload.id,
      );
      if (isPresent) {
        isPresent.quantity = isPresent.quantity + 1;
        const newObj = { cart: [...state.cart] };
        state = newObj;
      } else {
        action.payload.quantity = 1;
        const newObj = { cart: [...state.cart, action.payload] };
        state = newObj;
      }
      console.log(state.cart);
      return state;

    case "REMOVE_FROM_CART":
      isPresent = state.cart.find((item) => item.id === action.payload);
      if (isPresent.quantity > 1) {
        isPresent.quantity -= 1;
        const newObj = { cart: [...state.cart] };
        state = newObj;
      } else {
        const filtered = state.cart.filter(
          (items) => items.id != action.payload,
        );
        const newObj = { cart: [...filtered] };
        state = newObj;
      }
      return state;

    default:
      console.log("No case matched");
  }
}
export { initialState, CartReducer };
