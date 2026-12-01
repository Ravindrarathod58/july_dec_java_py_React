export const initialState = {};

export function AuthReducer(state, action) {
  if (action.type === "SAVE") {
    state = action.payLoad;
  }

  return state;
}
