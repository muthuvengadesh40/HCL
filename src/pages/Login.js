import React, { useState, useContext } from "react";
import { loginUser } from "../services/authservice";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { login } = useContext(AuthContext); // ✅ correct place

  const handleLogin = (e) => {
    e.preventDefault();

    loginUser({ email, password })
      .then((res) => {
        login(res.data.token); // ✅ use context login
        console.log("Login successful");

        navigate("/menu");
      })
      .catch((err) => {
        console.log("Login failed:", err);
      });
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;