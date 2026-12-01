import { Route, Routes } from "react-router";
import Register from "./Pages/Register";
import { useContext } from "react";
import { AuthContext } from "./Context/AuthContext";
import AdminDashboard from "./Pages/AdminDashboard";
import UserDashBoard from "./Pages/UserDashBoard";
function App() {
  const { data, dispatch } = useContext(AuthContext);
  return (
    <div>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            data.Role === "ADMIN" ? <AdminDashboard /> : <UserDashBoard />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
