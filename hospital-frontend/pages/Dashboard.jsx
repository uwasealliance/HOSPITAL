import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axios"; // Hamagara ya instance twakoze

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Hamagara API ukoresheje endpoint gusa
    axiosInstance.get("/dashboard-data")
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Hari ikibazo cyabaye!");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-slate-500 p-4">Iri gushaka amakuru...</div>;
  if (error) return <div className="text-rose-500 p-4">{error}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard Content</h1>
      <div className="bg-slate-50 p-4 rounded-lg border">
        {/* Hano urerekana amakuru avuye kuri API */}
        <pre className="text-sm">{JSON.stringify(data, null, 2)}</pre>
      </div>
    </div>
  );
}

export default Dashboard;