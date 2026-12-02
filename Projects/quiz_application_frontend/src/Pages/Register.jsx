import { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext.jsx";
import { useNavigate, Link } from "react-router";
function Register() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confPass, setConfPass] = useState("");
  const [email, setEmail] = useState("");
  const [isError, setIsError] = useState(false);
  const [message, setMessage] = useState("");
  const { data, dispatch } = useContext(AuthContext);
  const navigate = useNavigate();
  function submit(e) {
    e.preventDefault();
  }

  async function register() {
    if (password !== confPass) {
      setIsError(true);
      setMessage("Password did not matched");
    }
    const payLoad = {
      userName: userName,
      email: email,
      password: password,
    };
    try {
      const res = await fetch("http://localhost:8080/user/register", {
        method: "post",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payLoad),
      });
      const data = await res.json();

      console.log(data);
      dispatch({ type: "SAVE", payLoad: data });
      navigate("/dashboard");
    } catch (error) {
      setIsError(true);
      setMessage("Error Registering user");
    }
  }

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="container border w-50 p-3 rounded-4 shadow">
        <h1 className="text-center">Register</h1>
        {isError && (
          <div className="alert alert-danger" role="alert">
            {message}
          </div>
        )}
        <form
          onSubmit={submit}
          className="d-flex justify-content-center align-items-center flex-column gap-3"
          style={{ minHeight: "50vh" }}
        >
          <div className=" w-75 d-flex justify-content-between align-items-center">
            <label htmlFor="userName">UserName</label>
            <input
              className="form-control w-75"
              type="text"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>
          <div className=" w-75 d-flex justify-content-between align-items-center">
            <label htmlFor="email">Email</label>
            <input
              className="form-control w-75"
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className=" w-75 d-flex justify-content-between align-items-center">
            <label htmlFor="password">Password</label>
            <input
              className="form-control w-75"
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className=" w-75 d-flex justify-content-between align-items-center">
            <label htmlFor="confPass">Confirm Password</label>
            <input
              className="form-control w-75"
              type="text"
              placeholder="Reenter your password"
              value={confPass}
              onChange={(e) => setConfPass(e.target.value)}
            />
          </div>
          <div className="w-75 d-flex flex-column">
            <button onClick={register} className="btn btn-success">
              Register
            </button>
            <Link to={"/"}>Already have account? sign in!</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Register;
