import { createContext, useReducer } from "react";
import { initialState, AuthReducer } from "../Reducers/AuthReducer";
export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [data, dispatch] = useReducer(AuthReducer, initialState);
  return (
    <AuthContext.Provider value={{ data, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}
