import { Route, Routes } from "react-router";
import Register from "./Pages/Register";
import { useContext, useEffect } from "react";
import { AuthContext } from "./Context/AuthContext";
import AdminDashboard from "./Pages/AdminDashboard";
import UserDashBoard from "./Pages/UserDashBoard";
import Login from "./Pages/Login";
function App() {
  const { data, dispatch } = useContext(AuthContext);
  useEffect(() => {
    if (localStorage.getItem("user")) {
      dispatch({
        type: "SAVE",
        payLoad: JSON.parse(localStorage.getItem("user")),
      });
    } else {
      dispatch({ type: "SAVE", payLoad: {} });
    }
  }, []);
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            data.role === "ADMIN" ? <AdminDashboard /> : <UserDashBoard />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
