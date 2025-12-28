import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post("http://localhost:8080/api/login", {
      email,
      password,
    });

    if (res.data.success) {
      alert("Login Success");
      localStorage.setItem("token", res.data.token);
      navigate("/home");
    } else {
      alert(res.data.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding:"20px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        
        <input type="email" placeholder="Email"
          value={email} onChange={(e)=>setEmail(e.target.value)}
          required />

        <input type="password" placeholder="Password"
          value={password} onChange={(e)=>setPassword(e.target.value)}
          required />

        <button type="submit" style={{ width: "100%", marginTop:"10px" }}>
          Login
        </button>

      </form>
    </div>
  );
};

export default Login;
