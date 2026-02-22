import React, { useState } from "react";
import API from "../utils/api.js";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      if (res.data.user.role === "admin") navigate("/admin");
      else navigate("/employee");
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="w-full bg-blue-900 h-160">
      <h1 className="text-4xl text-white p-5 font-bold pl-110">Asset Management System</h1>
    <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-6 relative top-12 left-110 w-100 bg-white">
      <h1 className="text-2xl font-bold">Login</h1>
      <input className="p-3 border-2 rounded"
        type="email"
        placeholder="Email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input className="p-3 border-2 rounded"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="border p-2 rounded bg-blue-900 text-white" type="submit">Login</button>

      <p className="p-3 pl-10 font-semibold">
    Don't have an account?{" "}
    <Link to="/register">Register here</Link>
  </p>
    </form>
    </div>
  );
}

export default Login;