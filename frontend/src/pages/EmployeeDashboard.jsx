import React, { useState, useEffect } from "react";
import API from "../utils/api.js";
import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const [assets, setAssets] = useState([]);
  const [requests, setRequests] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState("");
  const navigate = useNavigate();

  

  const fetchRequests = async () => {
  try {
    const res = await API.get("/requests/my");
    setRequests(res.data);
  } catch (err) {
    console.error("error:", err.response?.data || err.message);
  }
};

  useEffect(() => {
    const fetchAssets = async () => {
    try {
      const res = await API.get("/assets");
      setAssets(res.data);
    } catch (err) {
      console.error("error:", err.response?.data || err.message);
    }
  };



  const fetchRequests = async () => {
  try {
    const res = await API.get("/requests/my");
    setRequests(res.data);
  } catch (err) {
    console.error("error:", err.response?.data || err.message);
  }
};
    fetchAssets();
    fetchRequests();
  }, []);


  const handleRequest = async (e) => {
    e.preventDefault();
    if (!selectedAsset) return alert("Select an asset");
    try {
      await API.post("/requests", { asset: selectedAsset });
      setSelectedAsset("");
      fetchRequests();
    } catch (err) {
      console.error("error:", err.response?.data || err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="bg-gray-300 h-160 w-full p-10">
      <h1 className="text-2xl font-bold flex justify-between text-blue-900">Employee Dashboard 
        <button onClick={handleLogout} className="cursor-pointer" >Logout</button>
      </h1>

      <h2 className="pt-15 text-xl pb-5">Available Assets</h2>
      <form className="flex gap-5" onSubmit={handleRequest}>
        <select className="border-2 rounded p-3" value={selectedAsset} onChange={(e) => setSelectedAsset(e.target.value)} required>
          <option value="">--Select Asset--</option>
          {assets.map(a => (
            <option key={a._id} value={a._id}>
              {a.name} {a.assignedTo ? `(Assigned)` : ""}
            </option>
          ))}
        </select>
        <button type="submit" className="cursor-pointer text-white rounded p-3 bg-blue-900">Request Asset</button>
      </form>

      <h2 className="text-xl pb-5 pt-5">My Asset Requests</h2>
      <ul className="text-xl">
        {requests.length === 0 && <li>No requests yet</li>}
        {requests.map(r => (
          <li key={r._id}>
  {r.asset?.name || "Unknown Asset"} - {r.status?.charAt(0).toUpperCase() + r.status?.slice(1)}
</li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeDashboard;