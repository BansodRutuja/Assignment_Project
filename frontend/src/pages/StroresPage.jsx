// frontend/src/pages/StoresPage.jsx
import React, { useEffect, useState } from "react";
import axios from "../services/api"; // your axios instance
import Rating from "../components/Rating"; // optional rating component

const StoresPage = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStores = async () => {
    try {
      const token = localStorage.getItem("token"); // if auth needed
      const res = await axios.get("/stores", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStores(res.data.rows || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  if (loading) return <div>Loading stores...</div>;
  if (!stores.length) return <div>No stores found.</div>;

  return (
    <div>
      <h2>Stores</h2>
      <ul>
        {stores.map((store) => (
          <li key={store.id}>
            <strong>{store.name}</strong> - {store.address} - Rating:{" "}
            {store.avgRating ? store.avgRating.toFixed(1) : "No ratings"}
            {/* You can add a component to submit or update rating here */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StoresPage;
