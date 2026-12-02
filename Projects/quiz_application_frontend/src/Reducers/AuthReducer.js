export const initialState = {};

export function AuthReducer(state, action) {
  if (action.type === "SAVE") {
    if (localStorage.getItem("user")) {
      const user = JSON.parse(localStorage.getItem("user"));
      state = user;
    } else {
      const us = JSON.stringify(action.payLoad);
      localStorage.setItem("user", us);
      state = action.payLoad;
    }
  }

  return state;
}
