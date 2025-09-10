import React, { useState, useEffect } from "react";
import API from "../services/api";

export default function AdminDashboard() {
  const [totals, setTotals] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [form, setForm] = useState({ name:"", email:"", password:"", address:"", role:"user" });

  const fetchDashboard = async () => {
    const res = await API.get("/admin/dashboard");
    setTotals(res.data);
  };

  const fetchUsers = async () => {
    const res = await API.get("/admin/users");
    setUsers(res.data.rows);
  };

  const fetchStores = async () => {
    const res = await API.get("/admin/stores");
    setStores(res.data.rows);
  };

  const addUser = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/users", form);
      alert("User added");
      setForm({ name:"", email:"", password:"", address:"", role:"user" });
      fetchUsers();
    } catch(err) {
      alert(err.response.data.message);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
    fetchStores();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Total Users: {totals.totalUsers}</p>
      <p>Total Stores: {totals.totalStores}</p>
      <p>Total Ratings: {totals.totalRatings}</p>

      <h3>Add User</h3>
      <form onSubmit={addUser}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        <input placeholder="Address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} required/>
        <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
        <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
          <option value="user">User</option>
          <option value="owner">Owner</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Add User</button>
      </form>

      <h3>Users List</h3>
      <table border={1}>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Address</th><th>Role</th></tr>
        </thead>
        <tbody>
          {users.map(u=>(
            <tr key={u.id}>
              <td>{u.name}</td><td>{u.email}</td><td>{u.address}</td><td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Stores List</h3>
      <table border={1}>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Address</th><th>Avg Rating</th></tr>
        </thead>
        <tbody>
          {stores.map(s=>(
            <tr key={s.id}>
              <td>{s.name}</td><td>{s.email}</td><td>{s.address}</td><td>{s.avgRating ? s.avgRating.toFixed(1) : "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
