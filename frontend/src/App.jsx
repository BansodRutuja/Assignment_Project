import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StoresPage from "./pages/StoresPage";
import AdminDashboard from "./pages/AdminDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<StoresPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={
          <PrivateRoute roles={["admin"]}><AdminDashboard /></PrivateRoute>
        } />
         <Routes>
           <Route path="/" element={<StoresPage />} />
           <Route path="/login" element={<Login />} />
           <Route path="/register" element={<Register />} />
         </Routes>

        <Route path="/owner" element={
          <PrivateRoute roles={["owner"]}><OwnerDashboard /></PrivateRoute>
        } />

      </Routes>
    </Router>
  );
}

export default App;
