import { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Link, useNavigate } from "react-router";
function Login() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const { data, dispatch } = useContext(AuthContext);
  const navigate = useNavigate();
  function submit(e) {
    e.preventDefault();
  }

  async function login() {
    const payLoad = {
      email: email,
      password: password,
    };

    try {
      const res = await fetch("http://localhost:8080/user/login", {
        method: "post",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payLoad),
      });

      const d = await res.json();
      console.log(d);
      dispatch({ type: "SAVE", payLoad: d });
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center">
      <form
        onSubmit={submit}
        className="border w-25 d-flex flex-column justify-content-around align-items-center rounded-4 shadow-lg"
        style={{ height: "50vh" }}
      >
        <h1>Login</h1>
        <div className="d-flex flex-column w-75">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="enter email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>
        <div className="d-flex flex-column w-75">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>
        <div className="d-flex flex-column w-75">
          <button onClick={login} className="btn btn-success">
            Login
          </button>
          <Link to={"/register"}>Dont have account? signup!</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
