import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function OwnerDashboard() {
  const [storesRatings, setStoresRatings] = useState([]);

  const fetchRatings = async () => {
    const res = await API.get("/stores/owner/ratings");
    setStoresRatings(res.data);
  };

  useEffect(() => {
    fetchRatings();
  }, []);

  return (
    <div>
      <h2>Owner Dashboard</h2>
      {storesRatings.map(s => (
        <div key={s.store.id} style={{border:"1px solid #ccc", margin:10, padding:10}}>
          <h3>{s.store.name}</h3>
          <p>Average Rating: {s.avgRating.toFixed(1)}</p>
          <h4>User Ratings:</h4>
          <ul>
            {s.ratings.map(r=>(
              <li key={r.user.id}>{r.user.name} ({r.user.email}): {r.rating}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
