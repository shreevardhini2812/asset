import React, { useState } from "react";
import API from "../utils/api.js";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", { name, email, password, role });
      localStorage.setItem("token", res.data.token);
      if (role === "admin") navigate("/admin");
      else navigate("/employee");
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="w-full bg-blue-900 h-160">
      <h1 className="text-4xl text-white p-5 font-bold pl-110">Asset Management System</h1>
      
    <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-6 relative top-12 left-110 w-100 bg-white">
      <h1 className="text-2xl font-bold">Register</h1>
        <input className="p-3 border-2 rounded"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input className="p-3 border-2 rounded"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input className="p-3 border-2 rounded"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <select value={role} onChange={(e) => setRole(e.target.value)} required className="p-3 border-2 rounded">
        <option value="">Select Role</option>
        <option value="admin">Admin</option>
        <option value="employee">Employee</option>
      </select>

      <button className="border p-2 rounded bg-blue-900 text-white" type="submit">Register</button>
    </form>
    </div>
  );
}

export default Register;