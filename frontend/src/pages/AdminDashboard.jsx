import React, { useState, useEffect } from "react";
import API from "../utils/api.js";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [assets, setAssets] = useState([]);
  const [requests, setRequests] = useState([]);
  const [assetName, setAssetName] = useState("");
  const [assetDesc, setAssetDesc] = useState("");
  const navigate = useNavigate();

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
      const res = await API.get("/requests");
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
      const res = await API.get("/requests");
      setRequests(res.data);
    } catch (err) {
      console.error("error:", err.response?.data || err.message);
    }
  };
    fetchAssets();
    fetchRequests();
  }, []);


  const handleAddAsset = async (e) => {
    e.preventDefault();
    try {
      await API.post("/assets", { name: assetName, description: assetDesc });
      setAssetName("");
      setAssetDesc("");
      fetchAssets();
    } catch (err) {
      console.error("error:", err.response?.data || err.message);
    }
  };


  const handleDeleteAsset = async (id) => {
    try {
      await API.delete(`/assets/${id}`);
      fetchAssets();
    } catch (err) {
      console.error("error:", err.response?.data || err.message);
    }
  };


  const approveRequest = async (id) => {
    try {
      await API.put(`/requests/${id}/approve`);
      fetchRequests();
    } catch (err) {
      console.error("error:", err.response?.data || err.message);
    }
  };


  const rejectRequest = async (id) => {
    try {
      await API.put(`/requests/${id}/reject`);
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
      <h1 className="text-2xl font-bold flex justify-between text-blue-900">
        Admin Dashboard{" "}
        <button className="cursor-pointer" onClick={handleLogout}>
          Logout
        </button>
      </h1>

      <h2 className="pt-15 text-xl pb-5">Add Asset</h2>
      <form onSubmit={handleAddAsset} className="flex gap-5">
        <input className="border-2 rounded p-3"
          placeholder="Asset Name"
          value={assetName}
          onChange={(e) => setAssetName(e.target.value)}
          required
        />
        <input className="border-2 rounded p-3"
          placeholder="Description"
          value={assetDesc}
          onChange={(e) => setAssetDesc(e.target.value)}
        />
        <button className="cursor-pointer text-white rounded p-3 bg-blue-900" type="submit">Add Asset</button>
      </form>

      <h2 className="text-xl pb-5 pt-5">Assets</h2>
      <ul className="text-xl flex flex-col gap-5">
        {assets.map((a) => (
          <li key={a._id}>
            {a.name} - {a.description || "No description"}
            <button className="relative left-10 p-2 bg-blue-900 rounded cursor-pointer text-white" onClick={() => handleDeleteAsset(a._id)}>Delete</button>
          </li>
        ))}
      </ul>

      <h2 className="pt-5 pb-5 text-xl">Asset Requests</h2>
      <ul>
  {requests.map((r) => (
    <li className="text-xl flex gap-4" key={r._id}>
      {r.asset?.name || "Unknown Asset"} requested by {r.requestedBy?.name || "Unknown User"} -{" "}
      {r.status?.charAt(0).toUpperCase() + r.status?.slice(1)}
      {r.status === "pending" && (
        <div>
          <button className="bg-green-600 text-white rounded border p-2" onClick={() => approveRequest(r._id)}>Approve</button>
          <button className="bg-red-600 text-white rounded border p-2" onClick={() => rejectRequest(r._id)}>Reject</button>
        </div>
      )}
    </li>
  ))}
</ul>
    </div>
  );
}

export default AdminDashboard;